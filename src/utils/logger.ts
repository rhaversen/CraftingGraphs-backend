import { createLogger, format, transports } from 'winston'

const { combine, timestamp, printf, colorize } = format

const logFormat = printf(({ level, message, timestamp: ts, service, ...meta }) => {
	const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : ''
	return `${ts} [${service}] ${level}: ${message}${metaStr}`
})

const logger = createLogger({
	defaultMeta: { service: 'craftinggraphs-backend' },
	format: combine(
		timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
		logFormat
	),
	transports: [
		new transports.File({ filename: 'logs/error.log', level: 'error' }),
		new transports.File({ filename: 'logs/combined.log' }),
		new transports.Console({
			format: combine(colorize(), logFormat)
		})
	]
})

export default {
	error: (message: string, meta?: object) => logger.error(message, meta),
	warn: (message: string, meta?: object) => logger.warn(message, meta),
	info: (message: string, meta?: object) => logger.info(message, meta),
	http: (message: string, meta?: object) => logger.http(message, meta),
	verbose: (message: string, meta?: object) => logger.verbose(message, meta),
	debug: (message: string, meta?: object) => logger.debug(message, meta),
	silly: (message: string, meta?: object) => logger.silly(message, meta)
}
