import type { asset } from '$app/paths';

type ClipName<Path> = Path extends `hexnotch/features/${infer Name}.webm` ? Name : never;
export type Demo = readonly [ClipName<Parameters<typeof asset>[0]>, string];
export type Tool = {
	name: string;
	description: string;
	clips: readonly Demo[];
	settings?: boolean;
};
export type Chapter = { title: string; tools: Tool[]; settings?: boolean };

export const desktop: Demo[] = [
	['control-volume', 'Control Panel'],
	['playback', 'Music'],
	['search', 'Search'],
	['focus', 'Focus'],
	['daily-usage', 'Screen time']
];

export const chapters: Chapter[] = [
	{
		title: 'Files within reach.',
		tools: [
			{
				name: 'Universal Search',
				description:
					'Search apps, files, folders and Windows settings. Open the optional flyout with your search shortcut and use Tab to change filters.',
				clips: [
					['flyout-current', 'Flyout Search'],
					['flyout-option', 'Flyout settings'],
					['search', 'Search'],
					['filters', 'Filters'],
					['favorites', 'Pin a result'],
					['collections', 'Favorites'],
					['recent', 'Recent'],
					['edit-query', 'Edit query'],
					['launch', 'Launch'],
					['index', 'Indexing']
				]
			},
			{
				name: 'File Shelf',
				description:
					'Group files and folders with Ctrl+click, or click one to narrow the selection. Choose Copy or Move and drag to another window.',
				clips: [
					['file-drop', 'Add files'],
					['group', 'Copy or move'],
					['copy-files', 'Transfer'],
					['multi-select', 'Multi-select'],
					['select-one', 'Select one'],
					['remove-file', 'Remove'],
					['clear-files', 'Clear']
				]
			},
			{
				name: 'Clipboard history',
				description:
					'Search by keyword or filter by type. Click a card to paste, pin it to keep it after clearing history, or pause capture.',
				clips: [
					['clipboard-search', 'Search'],
					['clipboard-filter', 'Filter'],
					['clipboard-pin', 'Pin'],
					['clipboard-scroll', 'Browse'],
					['clipboard-pause', 'Pause capture'],
					['clipboard-clear', 'Clear']
				]
			},
			{
				name: 'Clipboard drag & drop',
				description:
					'Drag a card into a compatible app to copy it. Hold Ctrl as you start dragging text or a link to attach a .txt file.',
				clips: [
					['drag-text', 'Text'],
					['drag-image', 'Image'],
					['drag-link', 'Link'],
					['drag-files', 'Files'],
					['drag-folder', 'Folder'],
					['drag-attach-text', 'Ctrl + text'],
					['drag-attach-link', 'Ctrl + link'],
					['drag-cancel', 'Esc to cancel']
				]
			}
		]
	},
	{
		title: 'Time for the task at hand.',
		tools: [
			{
				name: 'Pomodoro',
				description:
					'Choose a topic and start a focus timer. Look back at how you spent the past seven days.',
				clips: [
					['focus', 'Start'],
					['sessions', 'Topics'],
					['resume', 'Resume'],
					['focus-history', 'History'],
					['reset', 'Reset']
				]
			},
			{
				name: 'Calendar & tasks',
				description: 'Click the date to plan your day and check off tasks as you go.',
				clips: [
					['complete-task', 'Complete'],
					['calendar', 'Browse dates'],
					['agenda', 'Agenda'],
					['add-task', 'Add task'],
					['remove-task', 'Remove']
				]
			},
			{
				name: 'Prayer times',
				description: 'Check today’s prayer times on a timeline for your city.',
				clips: [['prayer', 'Daily timeline']]
			},
			{
				name: 'Screen time',
				description:
					'Compare your week with today and see which apps ran in the foreground or background.',
				clips: [
					['screen-time', 'Week'],
					['daily-usage', 'Daily usage'],
					['clear-usage', 'Clear history']
				]
			}
		]
	},
	{
		title: 'Stay in the flow.',
		tools: [
			{
				name: 'Control Panel',
				description:
					'Adjust volume and brightness, mute your microphone, switch dark mode, and keep your screen awake. Check power status or turn the screen off. Available in HexNotch 1.4.0 and later.',
				clips: [
					['control-panel', 'Overview'],
					['control-volume', 'Volume'],
					['control-brightness', 'Brightness'],
					['control-mic', 'Microphone'],
					['control-dark', 'Dark mode'],
					['control-awake', 'Keep awake']
				]
			},
			{
				name: 'Devices & connections',
				description:
					'Choose sound output, microphone and brightness display. Browse Wi-Fi networks and Bluetooth devices from their own pickers.',
				clips: [
					['control-output', 'Sound output'],
					['control-input', 'Microphone'],
					['control-display', 'Display'],
					['control-wifi', 'Wi-Fi'],
					['control-bluetooth', 'Bluetooth']
				]
			},
			{
				name: 'Music controls',
				description: 'Skip a track or seek along the waveform without opening your player.',
				clips: [
					['seek', 'Seek'],
					['playback', 'Play & pause'],
					['tracks', 'Skip'],
					['music-bars', 'Visualizer'],
					['looping', 'Collapsed'],
					['visualizer', 'Waveform']
				]
			},
			{
				name: 'System monitor',
				description:
					'Watch live CPU, memory, GPU, disk and network graphs. Sort processes to see what’s busy.',
				clips: [
					['performance', 'Live graphs'],
					['sort', 'Sort'],
					['close-review', 'Close prompt']
				]
			},
			{
				name: 'Clock & navigation',
				description:
					'Hover over the clock to open the notch. Use the dock or keyboard to change pages, then move away to tuck it back.',
				clips: [
					['hover', 'Hover'],
					['navigation', 'Dock'],
					['shortcuts', 'Shortcuts'],
					['idle', 'Auto-hide'],
					['minimal-strip', 'Minimal'],
					['caps-popup', 'Caps Lock']
				]
			},
			{
				name: 'Ambient indicators',
				description:
					'Ribbon, Glint or Fan moves beside the clock while the notch is collapsed. Choose None in Appearance to turn it off.',
				clips: [
					['ribbon', 'Ribbon'],
					['glint', 'Glint'],
					['fan', 'Fan'],
					['reveal', 'Expand'],
					['return', 'Collapse']
				]
			}
		]
	},
	{
		title: 'Make it yours.',
		settings: true,
		tools: [
			{
				name: 'Appearance',
				description:
					'Float the notch or hang it from the edge. Preview themes, sizes and curves as you adjust them.',
				clips: [
					['themes', 'Themes'],
					['customize', 'Indicator'],
					['shape', 'Shape'],
					['floating-gap', 'Gap'],
					['dimensions', 'Size'],
					['corners', 'Corners'],
					['minimal-settings', 'Minimal'],
					['minimal-color', 'Minimal color'],
					['sync', 'Visualizer sync']
				]
			},
			{
				name: 'Theme palettes',
				settings: false,
				description:
					'Preview ten themes in Appearance. See how Light and Ocean carry through search fields, cards and charts.',
				clips: [
					['light', 'Light'],
					['ocean', 'Ocean']
				]
			},
			{
				name: 'Pages & displays',
				description: 'Reorder the dock, hide tools and choose a monitor or follow your pointer.',
				clips: [
					['page-order', 'Reorder'],
					['page-toggle', 'Visibility'],
					['height', 'Height'],
					['display', 'Monitor'],
					['timing', 'Hover delay']
				]
			},
			{
				name: 'Notifications & reminders',
				description:
					'Choose which popups appear and set sounds for notifications, focus sessions and prayer times.',
				clips: [
					['sounds', 'Sounds'],
					['popups', 'Popups'],
					['popup-duration', 'Duration'],
					['city', 'City'],
					['reminders', 'Prayer reminders'],
					['repeat', 'Focus reminders']
				]
			},
			{
				name: 'Shortcuts & preferences',
				description:
					'Assign global keys, set clipboard history limits and choose whether HexNotch starts with Windows.',
				clips: [
					['bindings', 'Keys'],
					['retention', 'Clipboard'],
					['topics', 'Topics'],
					['autostart', 'Startup'],
					['updates', 'Updates']
				]
			}
		]
	}
];
