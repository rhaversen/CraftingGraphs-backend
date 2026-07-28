import { Router } from 'express'
import mongoose from 'mongoose'

import logger from '../utils/logger.js'

const router = Router()

router.get('/livez', (_req, res) => {
	res.status(200).send('OK')
})

router.get('/readyz', (_req, res) => {
	const mongooseReady = mongoose.connection.readyState === 1 || process.env.NODE_ENV === 'development'
	if (!mongooseReady) { logger.error('MongoDB not ready') }
	if (mongooseReady) {
		res.status(200).send('OK')
	} else {
		res.status(503).send('Database unavailable')
	}
})

export default router
