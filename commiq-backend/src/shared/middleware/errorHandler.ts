import { Request, Response, NextFunction } from 'express';

export interface ApiError extends Error {
  statusCode?: number;
  details?: unknown;
}

export class HttpError extends Error implements ApiError {
  constructor(
    public statusCode: number = 500,
    message: string = 'Internal Server Error',
    public details?: unknown
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export const errorHandler = (
  error: ApiError | Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode =
    error instanceof HttpError ? error.statusCode : 500;
  const message =
    error instanceof HttpError
      ? error.message
      : 'Internal Server Error';
  const details =
    error instanceof HttpError ? error.details : undefined;

  console.error(
    `[${new Date().toISOString()}] Error:`,
    error
  );

  const errorResponse: Record<string, unknown> = {
    success: false,
    error: {
      message,
      statusCode,
    },
  };

  if (details) {
    (errorResponse.error as Record<string, unknown>).details =
      details;
  }

  res.status(statusCode).json(errorResponse);
};

export const notFoundHandler = (
  _req: Request,
  res: Response
) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found',
      statusCode: 404,
    },
  });
};
