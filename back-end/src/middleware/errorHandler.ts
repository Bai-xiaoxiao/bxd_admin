import { Request, Response, NextFunction } from 'express'
import logger from '../utils/logger'

export interface ErrorResponse {
  success: boolean
  message: string
  data?: any
  timestamp: string
  path?: string
}

export class AppError extends Error {
  public statusCode: number
  public isOperational: boolean
  public path?: string

  constructor(message: string, statusCode: number) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true

    Error.captureStackTrace(this, this.constructor)
  }
}

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction): void => {
  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  })

  if (err instanceof AppError) {
    const response: ErrorResponse = {
      success: false,
      message: err.message,
      timestamp: new Date().toISOString(),
      path: req.path,
    }

    res.status(err.statusCode).json(response)
    return
  }

  const statusCode = err instanceof AppError ? err.statusCode : 500
  const message = err.message || '服务器内部错误，请稍后重试'

  const response: ErrorResponse = {
    success: false,
    message,
    timestamp: new Date().toISOString(),
    path: req.path,
  }

  if (process.env.NODE_ENV === 'development') {
    response.data = {
      stack: err.stack,
      name: err.name,
    }
  }

  res.status(statusCode).json(response)
}

export const notFoundHandler = (req: Request, res: Response, next: NextFunction): void => {
  const error = new AppError(`找不到路径: ${req.originalUrl}`, 404)
  next(error)
}
