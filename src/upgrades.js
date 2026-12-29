import { DEFAULT_PORT } from './config.js'

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port and monitor ID were text
	(_context, { config }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (typeof config?.port === 'string' || typeof config?.monitor_id === 'string') {
			config.port = Number(config.port) || DEFAULT_PORT
			config.monitor_id = Number(config.monitor_id) || 0
			result.updatedConfig = config
		}
		return result
	},
]
