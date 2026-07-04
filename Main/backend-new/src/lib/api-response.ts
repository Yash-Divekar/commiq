import type { Response } from "express";

export interface StandardResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, any>;
  error?: {
    code?: string;
    details?: any;
  };
}

const hasMeta = (meta?: Record<string, any>) => Boolean(meta && Object.keys(meta).length > 0);

export const successResponse = <T>(
  res: Response,
  message: string,
  data?: T,
  options?: { meta?: Record<string, any> | undefined; status?: number }
) => {
  const payload: StandardResponse<T> = {
    success: true,
    message,
  };

  if (data !== undefined) {
    payload.data = data;
  }

  if (options?.meta && hasMeta(options.meta)) {
    payload.meta = options.meta;
  }

  return res.status(options?.status ?? 200).json(payload);
};

export const errorResponse = (
  res: Response,
  status: number,
  message: string,
  code?: string,
  details?: any
) => {
  const payload: StandardResponse = {
    success: false,
    message,
  };

  if (code || details !== undefined) {
    payload.error = {};
    if (code) {
      payload.error.code = code;
    }
    if (details !== undefined) {
      payload.error.details = details;
    }
  }

  return res.status(status).json(payload);
};

export const createdResponse = <T>(
  res: Response,
  message: string,
  data?: T,
  meta?: Record<string, any>
) => successResponse(res, message, data, { meta, status: 201 });
