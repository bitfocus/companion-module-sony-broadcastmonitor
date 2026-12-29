import { INPUTS_A, INPUTS_X, MENU_BUTTONS, NUMERIC_BUTTONS, ON_OFF_TOGGLE, STATUS_ITEMS } from './choices.js'

const X = ['BVM-X', 'PVM-X']
const A = ['PVM-A', 'LMD-A']

const ON_OFF_ACTIONS = [
	['marker', 'Marker'],
	['monochr', 'Monochrome'],
	['manphase', 'Manual Phase', ['BVM-E', ...X]],
	['manchr', 'Manual Chroma', ['BVM-E', ...X]],
	['mancont', 'Manual Contrast', ['BVM-E', ...X]],
	['manbrt', 'Manual Brightness', ['BVM-E', ...X]],
	['blueonly', 'Blue Only'],
	['hdelay', 'Horizontal Delay', ['BVM-E']],
	['vdelay', 'Vertical Delay', ['BVM-E']],
	['rcutoff', 'Red Cut Off', ['BVM-E', ...X]],
	['gcutoff', 'Green Cut Off', ['BVM-E', ...X]],
	['bcutoff', 'Blue Cut Off', ['BVM-E', ...X]],
	['aperture', 'Aperture', ['BVM-E', ...X]],
	['power', 'Power'],
	['chromaup', 'Chroma Up Display', ['BVM-E', ...A]],
	['charmute', 'Character Mute', ['BVM-E', ...X]],
	['coladj', 'Manual Color Temperature', ['BVM-E']],
	['sidebyside', 'Side by Side Display', ['BVM-E', ...A]],
	['wipe', 'Wipe Display', ['BVM-E', ...A]],
	['blend', 'Blend Display', ['BVM-E', ...A]],
	['butterfly', 'Butterfly Display', ['BVM-E']],
	['pixelzoom', 'Pixel Zoom Display', ['BVM-E']],
	['nativescan', 'Native Scan'],
	['markeraspect', 'Aspect Marker', ['BVM-E', ...X]],
	['markerarea1', 'Layer 1 Marker', ['BVM-E', ...X]],
	['markerarea2', 'Layer 2 Marker', ['BVM-E', ...X]],
	['ppintlc', 'Interlace Display', ['BVM-E', 'BVM-X']],
	['alm', 'Audio Level Meter Display', ['BVM-E', ...A]],
	['timecode', 'Timecode Display'],
	['statusdisp', 'Status Display', ['BVM-E']],
	['markeraspline', 'Aspect Marker Line Display', ['BVM-E', ...X]],
	['markerblkhalf', 'Aspect Blanking Half Display', ['BVM-E', ...X]],
	['markerblkblack', 'Aspect Blanking Black Display', ['BVM-E', ...X]],
	['markercenter', 'Center Marker Display', ['BVM-E', ...X]],
	['hflip', 'Horizontal Flip', A],
	['flickerfree', 'Flicker Free', ['BVM-E', ...X, 'PVM-A']],
]

export function getActions(instance, monitorType) {
	const actions = {}
	const add = (id, name, types, label, choices, defaultValue, run) => {
		if (types && monitorType !== 'all' && !types.includes(monitorType)) return
		actions[id] = {
			name,
			options: [{ type: 'dropdown', id: 'state', label, default: defaultValue, choices }],
			callback: ({ options }) => run(options.state),
		}
	}
	const pressButton = (button) => instance.device?.pressButton(button)
	const set = (id) => (state) => instance.device?.set(id.toUpperCase(), state)

	add('input_bvm-x', 'BVM-X Input Select', ['BVM-X'], 'Input', INPUTS_X, '1', pressButton)
	add('input_pvm-x', 'PVM-X Input Select', ['PVM-X'], 'Input', INPUTS_X, '1', pressButton)
	add('input_pvm-a', 'PVM-A Input Select', ['PVM-A'], 'Input', INPUTS_A, '1', pressButton)
	add('input_lmd-a', 'LMD-A Input Select', ['LMD-A'], 'Input', INPUTS_A, '1', pressButton)

	for (const [id, name, types] of ON_OFF_ACTIONS) add(id, name, types, 'State', ON_OFF_TOGGLE, 'ON', set(id))

	const aspects = [
		{ id: '4BY3', label: '4:3' },
		{ id: '16BY9', label: '16:9' },
		{ id: 'TOGGLE', label: 'Toggle' },
	]
	add('aspect', 'Aspect Ratio', ['BVM-E', ...A], 'State', aspects, '16BY9', set('aspect'))

	const scanModes = [
		{ id: 'UNDER', label: 'Underscan' },
		{ id: 'OVER', label: 'Overscan' },
		{ id: 'OVERMAT', label: 'Over Mat' },
		{ id: 'TOGGLE', label: 'Toggle' },
	]
	// Sony's name for Over Mat has no second E. The id is the one buttons were saved with in version 1.
	add('scanmode', 'Scan Mode', ['BVM-E'], 'State', scanModes, 'UNDER', (state) =>
		instance.device?.set('SCANMODE', state === 'OVERMAT' ? 'OVRMAT' : state),
	)

	const addresses = [
		{ id: 'SINGLE', label: 'Single' },
		{ id: 'GROUP', label: 'Group' },
	]
	add('showaddr', 'Show Address', ['BVM-E'], 'State', addresses, 'SINGLE', set('showaddr'))

	const buttons = [...MENU_BUTTONS, ...NUMERIC_BUTTONS]
	add('button_press', 'Generic Button Press', undefined, 'Button', buttons, 'MENU', pressButton)
	add('status_request', 'Status', undefined, 'Information', STATUS_ITEMS, 'MODEL', (item) =>
		instance.device?.requestStatus(item),
	)
	return actions
}
