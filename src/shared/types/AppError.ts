export interface AppErrorDetails {
  [key: string]: string | number | boolean | string[] | undefined
}

export class AppError<T extends AppErrorDetails = AppErrorDetails> extends Error {
  public readonly code: string
  public readonly statusCode: number
  public readonly correlationId?: string
  public readonly details?: T

  constructor(
    message: string,
    code: string = 'UNKNOWN_ERROR',
    statusCode: number = 500,
    correlationId?: string,
    details?: T
  ) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.statusCode = statusCode
    this.correlationId = correlationId
    this.details = details
  }

  static isAppError(error: unknown): error is AppError {
    return error instanceof AppError
  }
}
