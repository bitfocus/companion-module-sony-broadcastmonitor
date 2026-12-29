import { MONITOR_TYPES } from './choices.js'

export const DEFAULT_PORT = 53484

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the monitor',
			width: 8,
			default: '',
			minLength: 1,
		},
		{ type: 'number', id: 'port', label: 'Port', width: 4, default: DEFAULT_PORT, min: 1, max: 65535 },
		{
			type: 'number',
			id: 'monitor_id',
			label: 'Monitor ID',
			description: 'The Monitor ID in the menu of the monitor, or 0 if the monitor is set to Peer to Peer',
			width: 6,
			default: 1,
			min: 0,
			max: 99,
		},
		{
			type: 'dropdown',
			id: 'monitor_type',
			label: 'Show actions for',
			width: 6,
			default: 'all',
			choices: MONITOR_TYPES,
		},
	]
}
