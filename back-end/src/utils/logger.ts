import { createLogger, format, transports } from 'winston'
import { join } from 'path'
import DailyRotateFile from 'winston-daily-rotate-file'

const { combine, timestamp, printf, colorize, simple } = format

const logFormat = printf(({ level, message, timestamp, stack }) => {
  if (stack) {
    return `${timestamp} [${level.toUpperCase()}]: ${message}\n${stack}`
  }
  return `${timestamp} [${level.toUpperCase()}]: ${message}`
})

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), logFormat),
  transports: [
    new transports.Console({
      format: combine(colorize(), simple()),
    }),
    new DailyRotateFile({
      filename: join(process.env.LOG_DIR || 'logs', '%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d',
      level: 'info',
    }),
    new DailyRotateFile({
      filename: join(process.env.LOG_DIR || 'logs', 'error-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d',
      level: 'error',
    }),
  ],
})

export default logger
