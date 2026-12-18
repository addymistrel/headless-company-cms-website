import { randomUUID } from 'node:crypto';

import type { NextRequest } from 'next/server';

import { getClientIp } from '@/lib/api/client-ip';
import { createdResponse, errorResponse } from '@/lib/api/api-responses';
import { readJsonBody } from '@/lib/api/read-json-body';
import { createContactMessage } from '@/lib/cms/contact-messages';
import { isWriteClientConfigured } from '@/lib/cms/sanity-write-client';
import {
  isSpamSubmission,
  validateContactMessage,
  type ContactMessageData,
} from '@/lib/contact/contact-message-schema';
import { logError } from '@/lib/logging/log-error';
import { createRateLimiter } from '@/lib/rate-limit/create-rate-limiter';

const ROUTE_CONTEXT = 'POST /api/contact-messages';
const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 } as const;

const contactRateLimiter = createRateLimiter(RATE_LIMIT);

type ParsedMessage =
  | { readonly success: true; readonly data: ContactMessageData }
  | { readonly success: false; readonly response: Response };

async function parseContactMessage(request: NextRequest): Promise<ParsedMessage> {
  const body = await readJsonBody(request);

  if (!body.success) {
    return { success: false, response: errorResponse(body.message, body.status) };
  }

  const validation = validateContactMessage(body.data);

  if (!validation.success) {
    return {
      success: false,
      response: errorResponse('Please fix the highlighted fields', 422, {
        fields: validation.fieldErrors,
      }),
    };
  }

  return { success: true, data: validation.data };
}

function rateLimitedResponse(retryAfterSeconds: number): Response {
  return errorResponse('Too many messages, please try again later', 429, {
    headers: { 'Retry-After': String(retryAfterSeconds) },
  });
}

async function saveMessage(data: ContactMessageData): Promise<Response> {
  try {
    return createdResponse(await createContactMessage(data));
  } catch (error: unknown) {
    logError(error, ROUTE_CONTEXT);

    return errorResponse('We could not send your message, please try again', 502);
  }
}

export async function POST(request: NextRequest): Promise<Response> {
  if (!isWriteClientConfigured()) {
    logError(new Error('SANITY_API_WRITE_TOKEN is not set'), ROUTE_CONTEXT);

    return errorResponse('The contact form is not configured', 500);
  }

  const parsed = await parseContactMessage(request);

  if (!parsed.success) {
    return parsed.response;
  }

  if (isSpamSubmission(parsed.data)) {
    return createdResponse({ id: randomUUID(), submittedAt: new Date().toISOString() });
  }

  const rateLimit = contactRateLimiter.check(getClientIp(request.headers));

  if (!rateLimit.allowed) {
    return rateLimitedResponse(rateLimit.retryAfterSeconds);
  }

  return saveMessage(parsed.data);
}
