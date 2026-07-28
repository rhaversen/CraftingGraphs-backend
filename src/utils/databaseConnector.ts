import mongoose from 'mongoose'

import AppConfig from '../config/setupConfig.js'
import { shutDown } from '../index.js'

import logger from './logger.js'

const { maxRetryAttempts, retryInterval, mongooseOpts, retryWrites, w, appName } = AppConfig

const mongoUri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}/${process.env.DB_NAME}?retryWrites=${retryWrites}&w=${w}&appName=${appName}`

function isMemoryDatabase (): boolean {
	return mongoose.connection.host.toString() === '127.0.0.1'
}

async function connectToMongoDB (): Promise<void> {
	for (let attempt = 0; attempt < maxRetryAttempts; attempt++) {
		logger.info('Attempting connection to MongoDB')

		try {
			await mongoose.connect(mongoUri, mongooseOpts)
			logger.info('Connected to MongoDB')
			return
		} catch (error) {
			logger.error('Error connecting to MongoDB', { error })
			await new Promise((resolve) => setTimeout(resolve, retryInterval))
		}
	}

	logger.error(`Failed to connect to MongoDB after ${maxRetryAttempts} attempts. Shutting down.`)
	await shutDown()
}

const databaseConnector = {
	isMemoryDatabase,
	connectToMongoDB
}

export default databaseConnector
