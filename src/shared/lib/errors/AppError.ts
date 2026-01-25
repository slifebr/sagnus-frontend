export type AppErrorKind =
  | 'NETWORK'
  | 'AUTH'
  | 'VALIDATION'
  | 'CONFLICT'
  | 'NOT_FOUND'
  | 'SERVER'
  | 'UNKNOWN';

export type FieldViolation = {
  field: string;
  message: string;
};

export class AppError extends Error {
  readonly kind: AppErrorKind;
  readonly status?: number;
  readonly code?: string; // código do backend, se existir
  readonly requestId?: string;
  readonly details?: unknown;
  readonly violations?: FieldViolation[];

  constructor(params: {
    kind: AppErrorKind;
    message: string;         // mensagem para UI
    status?: number;
    code?: string;
    requestId?: string;
    details?: unknown;       // payload cru p/ logs
    violations?: FieldViolation[];
    cause?: unknown;
  }) {
    super(params.message);
    this.name = 'AppError';
    this.kind = params.kind;
    this.status = params.status;
    this.code = params.code;
    this.requestId = params.requestId;
    this.details = params.details;
    this.violations = params.violations;

    // opcional: manter cause (TS/JS moderno)
    // @ts-expect-error - compat
    this.cause = params.cause;
  }
}
