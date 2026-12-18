import type { ApiFieldErrors } from '@/lib/api/api-types';

interface IApiRequestErrorOptions extends ErrorOptions {
  readonly fields?: ApiFieldErrors;
}

export class ApiRequestError extends Error {
  readonly status: number;
  readonly fields: ApiFieldErrors;

  constructor(
    message: string,
    status: number,
    { fields = {}, ...options }: IApiRequestErrorOptions = {},
  ) {
    super(message, options);
    this.name = 'ApiRequestError';
    this.status = status;
    this.fields = fields;
  }
}
