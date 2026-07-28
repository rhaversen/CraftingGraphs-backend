import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'

import './utils/mongoosePlugins.js'
import AppConfig from './config/setupConfig.js'
import benchesRouter from './routes/benches.js'
import gamesRouter from './routes/games.js'
import itemsRouter from './routes/items.js'
import recipesRouter from './routes/recipes.js'
import serviceRouter from './routes/service.js'
import { runSeed } from './seed/seed.js'
import databaseConnector from './utils/databaseConnector.js'
import logger from './utils/logger.js'

const { NODE_ENV } = process.env as Record<string, string>

const app = express()

app.use(cors(AppConfig.corsConfig))
app.use(express.json())

app.use('/api/service', serviceRouter)
app.use('/api/v1/games', gamesRouter)
app.use('/api/v1/items', itemsRouter)
app.use('/api/v1/benches', benchesRouter)
app.use('/api/v1/recipes', recipesRouter)

await databaseConnector.connectToMongoDB()

if (NODE_ENV === 'development') {
	// DO NOT RUN SEED, DEV ENV IS CONNECTED TO PROD DB
	// await runSeed()
}

const server = app.listen(AppConfig.expressPort, () => {
	logger.info(`Server running on port ${AppConfig.expressPort}`)
})

export async function shutDown (): Promise<void> {
	logger.info('Closing server...')
	server.close()
	logger.info('Server closed')

	logger.info('Closing database connection...')
	await mongoose.connection.close()
	logger.info('Database connection closed')
}

process.on('unhandledRejection', (reason, promise): void => {
	const errorMessage = reason instanceof Error ? reason.message : String(reason)
	logger.error(`Unhandled Rejection: ${errorMessage}`, { reason, promise })
	if (NODE_ENV !== 'test') {
		throw new Error(`Unhandled Rejection: ${errorMessage}`)
	}
})

process.on('uncaughtException', (err): void => {
	logger.error('Uncaught exception', { error: err })
	if (NODE_ENV !== 'test') {
		throw err
	}
})

export default app
