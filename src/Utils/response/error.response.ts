import { Request, Response, NextFunction } from "express";

/**
 * Extended Error interface
 */
export interface ErrorResponse extends Error {
  statusCode?: number;
  cause?: any;
}

/**
 * Base Application Exception
 */
export class ApplicationException extends Error {
  public statusCode: number;
  public cause?: any;

  constructor(
    message: string,
    statusCode: number = 400,
    cause?: any
  ) {
    super(message);
    this.statusCode = statusCode;
    this.cause = cause;

    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * 400 - Bad Request
 */
export class BadRequestException extends ApplicationException {
  constructor(message: string = "Bad Request", cause?: any) {
    super(message, 400, cause);
  }
}

/**
 * 404 - Not Found
 */
export class NotFoundException extends ApplicationException {
  constructor(message: string = "Resource Not Found", cause?: any) {
    super(message, 404, cause);
  }
}

/**
 * 409 - Conflict
 */
export class ConflictException extends ApplicationException {
  constructor(message: string = "Conflict Error", cause?: any) {
    super(message, 409, cause);
  }
}

/**
 * 401 - Unauthorized
 */
export class UnauthorizedException extends ApplicationException {
  constructor(message: string = "Unauthorized", cause?: any) {
    super(message, 401, cause);
  }
}

/**
 * 403 - Forbidden
 */
export class ForbiddenException extends ApplicationException {
  constructor(message: string = "Forbidden", cause?: any) {
    super(message, 403, cause);
  }
}

/**
 * =========================
 * 🌟 Global Error Handler
 * =========================
 */
export const globalErrorResponse = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const error = err as ErrorResponse;

  const statusCode = error.statusCode ?? 500;

  return res.status(statusCode).json({
    status: statusCode,
    message: error.message || "Internal Server Error",
    cause: error.cause,
    stack: process.env.MODE === "dev" ? error.stack : undefined,
  });
};
