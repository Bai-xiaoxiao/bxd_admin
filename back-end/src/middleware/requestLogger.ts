import { Request, Response, NextFunction } from 'express'
import logger from '../utils/logger'

export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  const userAgent = req.get('user-agent') || ''
  const startTime = Date.now()

  res.on('finish', () => {
    const duration = Date.now() - startTime
    const logData = {
      method: req.method,
      url: req.url,
      status: res.statusCode,
      userAgent,
      duration: `${duration}ms`,
    }

    if (res.statusCode >= 500) {
      logger.error(logData)
    } else if (res.statusCode >= 400) {
      logger.warn(logData)
    } else {
      logger.info(logData)
    }
  })

  next()
}
