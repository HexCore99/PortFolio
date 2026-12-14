import type { asset } from '$app/paths';

type ClipName<Path> = Path extends `wi-notch/features/${infer Name}.webm` ? Name : never;
export type Demo = readonly [ClipName<Parameters<typeof asset>[0]>, string];
export type Tool = { name: string; description: string; clips: readonly Demo[] };
export type Chapter = { title: string; tools: Tool[]; settings?: boolean };

export const desktop: Demo[] = [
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
				description: 'Type a few letters to find an app, file or folder. Press Enter to open it.',
				clips: [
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
					'Drop files at the top of the screen, switch windows, then drag the whole group into place.',
				clips: [
					['file-drop', 'Add files'],
					['group', 'Copy or move'],
					['copy-files', 'Transfer'],
					['multi-select', 'Multi-select'],
					['remove-file', 'Remove'],
					['clear-files', 'Clear']
				]
			},
			{
				name: 'Clipboard history',
				description:
					'Find a link you copied earlier, pin a snippet, or pause capture when you need privacy.',
				clips: [
					['clipboard-search', 'Find text'],
					['clipboard-filter', 'Filter'],
					['clipboard-pin', 'Pin'],
					['clipboard-scroll', 'Browse'],
					['clipboard-pause', 'Pause capture'],
					['clipboard-clear', 'Clear']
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
					['shape', 'Shape'],
					['floating-gap', 'Gap'],
					['dimensions', 'Size'],
					['corners', 'Corners'],
					['minimal-settings', 'Minimal'],
					['sync', 'Visualizer sync']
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
					'Assign global keys, set clipboard history limits and choose whether WiNotch starts with Windows.',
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
