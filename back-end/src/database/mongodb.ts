import mongoose, { Connection } from 'mongoose'
import logger from '../utils/logger'

class Database {
  private static instance: Database
  private connection: Connection | null = null

  private constructor() {}

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database()
    }
    return Database.instance
  }

  public async connect(): Promise<void> {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bxd_admin'

    try {
      const connection = await mongoose.connect(mongoUri, {
        maxPoolSize: 10,
        minPoolSize: 5,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      })

      this.connection = connection.connection

      logger.info('MongoDB connected successfully')

      this.setupConnectionEvents()
    } catch (error) {
      logger.error('MongoDB connection error:', error)
      process.exit(1)
    }
  }

  public async disconnect(): Promise<void> {
    if (this.connection) {
      try {
        await mongoose.disconnect()
        logger.info('MongoDB disconnected successfully')
      } catch (error) {
        logger.error('MongoDB disconnect error:', error)
      }
    }
  }

  private setupConnectionEvents(): void {
    if (this.connection) {
      this.connection.on('disconnected', () => {
        logger.warn('MongoDB disconnected')
      })

      this.connection.on('reconnected', () => {
        logger.info('MongoDB reconnected')
      })
    }
  }
}

export default Database.getInstance()
