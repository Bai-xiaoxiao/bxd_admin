import express, { Application } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import dotenv from 'dotenv'

import logger from './utils/logger'
import { errorHandler, notFoundHandler } from './middleware/errorHandler'
import { requestLogger } from './middleware/requestLogger'
import router from './routes'
import Database from './database/mongodb'

dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 3000

app.use(helmet())
app.use(cors())
app.use(compression())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(requestLogger)

app.use(router)

app.use(notFoundHandler)
app.use(errorHandler)

const startServer = async (): Promise<void> => {
  try {
    await Database.connect()

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`)
      logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`)
    })
  } catch (error) {
    logger.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()

process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully')
  await Database.disconnect()
  process.exit(0)
})

process.on('SIGINT', async () => {
  logger.info('SIGINT received, shutting down gracefully')
  await Database.disconnect()
  process.exit(0)
})

export default app
