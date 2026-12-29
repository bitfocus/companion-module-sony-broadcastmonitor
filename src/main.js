import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { STATUS_ITEMS } from './choices.js'
import { DEFAULT_PORT, getConfigFields } from './config.js'
import { Monitor } from './monitor.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class MonitorInstance extends InstanceBase {
	/** @type {Monitor | undefined} */
	device

	async init(config) {
		this.setVariableDefinitions(
			Object.fromEntries(STATUS_ITEMS.map(({ id, label }) => [id.toLowerCase(), { name: label }])),
		)
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.setActionDefinitions(getActions(this, config.monitor_type ?? 'all'))
		this.setVariableValues(Object.fromEntries(STATUS_ITEMS.map(({ id }) => [id.toLowerCase(), undefined])))
		this.device = new Monitor(
			{ host: config.host, port: config.port || DEFAULT_PORT, id: config.monitor_id ?? 1 },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
				onValue: (item, value) => {
					if (STATUS_ITEMS.some(({ id }) => id === item)) this.setVariableValues({ [item.toLowerCase()]: value })
				},
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
