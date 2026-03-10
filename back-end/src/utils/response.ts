import { Response } from 'express'

export const successResponse = (
  res: Response,
  data: any,
  message?: string,
  statusCode: number = 200
): Response => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  })
}

export const errorResponse = (
  res: Response,
  message: string,
  statusCode: number = 500,
  data?: any
): Response => {
  return res.status(statusCode).json({
    success: false,
    message,
    data,
    timestamp: new Date().toISOString(),
  })
}
