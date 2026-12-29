export const MONITOR_TYPES = [
	{ id: 'all', label: 'All monitor types' },
	{ id: 'BVM-E', label: 'BVM-E171, BVM-E251' },
	{ id: 'BVM-X', label: 'BVM-X300' },
	{ id: 'PVM-X', label: 'PVM-X550' },
	{ id: 'PVM-A', label: 'PVM-A250, PVM-A170' },
	{ id: 'LMD-A', label: 'LMD-A240, LMD-A220, LMD-A170' },
]

export const ON_OFF_TOGGLE = [
	{ id: 'ON', label: 'On' },
	{ id: 'OFF', label: 'Off' },
	{ id: 'TOGGLE', label: 'Toggle' },
]

export const MENU_BUTTONS = [
	{ id: 'MENU', label: 'Menu' },
	{ id: 'MENUENT', label: 'Enter' },
	{ id: 'MENUUP', label: 'Up' },
	{ id: 'MENUDOWN', label: 'Down' },
]

export const NUMERIC_BUTTONS = [
	{ id: 'ENTER', label: 'Numeric Enter' },
	{ id: 'DELETE', label: 'Numeric Delete' },
	...Array.from({ length: 10 }, (_, i) => ({ id: String(i), label: `Numeric ${i}` })),
]

export const INPUTS_X = [
	{ id: '1', label: 'SDI 1 4K' },
	{ id: '2', label: 'SDI 1 2K' },
	{ id: '3', label: 'SDI 2 4K' },
	{ id: '4', label: 'SDI 2 2K' },
	{ id: '5', label: 'HDMI' },
]

export const INPUTS_A = [
	{ id: '1', label: 'SDI 1' },
	{ id: '2', label: 'SDI 2' },
	{ id: '3', label: 'HDMI' },
	{ id: '4', label: 'Composite' },
]

export const STATUS_ITEMS = [
	{ id: 'MODEL', label: 'Model Name' },
	{ id: 'SERIAL', label: 'Serial Number' },
	{ id: 'OPTIME', label: 'Operating Hours' },
	{ id: 'DEVTIME', label: 'Panel Operating Hours' },
	{ id: 'VERSION', label: 'Software Version' },
	{ id: 'SIGFORMAT', label: 'Input Signal Format' },
	{ id: 'CURRENT', label: 'Monitor States' },
]
