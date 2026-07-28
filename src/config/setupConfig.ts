import config from 'config'
import { type CorsOptions } from 'cors'
import { type ConnectOptions } from 'mongoose'

export interface AppConfigType {
	expressPort: number
	corsConfig: CorsOptions
	mongooseOpts: ConnectOptions
	maxRetryAttempts: number
	retryInterval: number
	retryWrites: string
	w: string
	appName: string
}

const AppConfig: AppConfigType = {
	expressPort: config.get('expressPort'),
	corsConfig: config.get('cors') as CorsOptions,
	mongooseOpts: { ...config.get('mongoose.options') } as ConnectOptions,
	maxRetryAttempts: config.get('mongoose.retrySettings.maxAttempts'),
	retryInterval: config.get('mongoose.retrySettings.interval'),
	retryWrites: config.get('mongoose.options.retryWrites') as string,
	w: config.get('mongoose.options.w') as string,
	appName: config.get('mongoose.options.appName') as string
}

export default AppConfig
