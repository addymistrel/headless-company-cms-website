export const DEFAULT_MAX_BODY_BYTES = 10_000;

export type JsonBodyResult =
  | { readonly success: true; readonly data: unknown }
  | { readonly success: false; readonly message: string; readonly status: 400 | 413 | 415 };

const TOO_LARGE: JsonBodyResult = {
  success: false,
  message: 'Request body is too large',
  status: 413,
};

const isJsonRequest = (headers: Headers): boolean =>
  headers.get('content-type')?.toLowerCase().includes('application/json') ?? false;

export async function readJsonBody(
  request: Request,
  maxBytes: number = DEFAULT_MAX_BODY_BYTES,
): Promise<JsonBodyResult> {
  if (!isJsonRequest(request.headers)) {
    return { success: false, message: 'Content-Type must be application/json', status: 415 };
  }

  if (Number(request.headers.get('content-length') ?? 0) > maxBytes) {
    return TOO_LARGE;
  }

  const text = await request.text();

  if (new TextEncoder().encode(text).length > maxBytes) {
    return TOO_LARGE;
  }

  try {
    return { success: true, data: JSON.parse(text) as unknown };
  } catch {
    return { success: false, message: 'Request body must be valid JSON', status: 400 };
  }
}
