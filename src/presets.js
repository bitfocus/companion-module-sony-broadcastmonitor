import { combineRgb } from '@companion-module/base'
import { MENU_BUTTONS, NUMERIC_BUTTONS } from './choices.js'

export function getPresets() {
	const presets = {}
	const add = ({ id, label }) => {
		presets[`button_${id}`] = {
			type: 'simple',
			name: label,
			style: { text: label, size: 18, color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
			steps: [{ down: [{ actionId: 'button_press', options: { state: id } }], up: [] }],
			feedbacks: [],
		}
		return `button_${id}`
	}
	const structure = [
		{ id: 'menu', name: 'Menu buttons', definitions: MENU_BUTTONS.map(add) },
		{ id: 'numeric', name: 'Numeric buttons', definitions: NUMERIC_BUTTONS.map(add) },
	]
	return { structure, presets }
}
