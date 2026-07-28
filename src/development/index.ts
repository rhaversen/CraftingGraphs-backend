process.env.NODE_ENV = 'development'

await import('../index.js')

const gracefulShutdown = (): void => {
	// eslint-disable-next-line n/no-process-exit
	process.exit(0)
}
process.on('SIGINT', gracefulShutdown)
process.on('SIGTERM', gracefulShutdown)

export {}
