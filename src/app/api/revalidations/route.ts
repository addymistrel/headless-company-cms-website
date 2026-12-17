import { revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

import { errorResponse } from '@/lib/api/api-responses';
import { logError } from '@/lib/logging/log-error';
import {
  getRevalidationTargets,
  type IRevalidationPayload,
} from '@/lib/revalidation/revalidation-targets';

const WAIT_FOR_CONTENT_LAKE = true;

export async function POST(request: NextRequest): Promise<Response> {
  const secret = process.env.SANITY_REVALIDATE_SECRET;

  if (!secret) {
    logError(new Error('SANITY_REVALIDATE_SECRET is not set'), 'POST /api/revalidations');

    return errorResponse('Revalidation is not configured', 500);
  }

  try {
    const { isValidSignature, body } = await parseBody<IRevalidationPayload>(
      request,
      secret,
      WAIT_FOR_CONTENT_LAKE,
    );

    if (!isValidSignature) {
      return errorResponse('Invalid signature', 401);
    }

    if (!body?._type) {
      return errorResponse('Missing document type', 400);
    }

    const targets = getRevalidationTargets(body);

    targets.forEach(({ path, type }) => revalidatePath(path, type));

    return NextResponse.json({ data: { revalidated: targets.map(({ path }) => path) } });
  } catch (error: unknown) {
    logError(error, 'POST /api/revalidations');

    return errorResponse('Failed to revalidate', 500);
  }
}
