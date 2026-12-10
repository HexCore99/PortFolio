import type { asset } from '$app/paths';

type DemoPath = Extract<Parameters<typeof asset>[0], `wi-notch/demos/${string}.mp4`>;
type IdFromPath<Path> = Path extends `wi-notch/demos/${infer Id}.mp4` ? Id : never;
type DemoId = IdFromPath<DemoPath>;

type Demo = {
	feature: Feature;
	id: DemoId;
	label: string;
	description: string;
	path: DemoPath;
	hasAudio: boolean;
};

export const features = [
	'Overview',
	'Media & volume',
	'Notifications',
	'Pomodoro',
	'Prayer times',
	'Customization'
] as const;
type Feature = (typeof features)[number];

const audioDemos: ReadonlySet<DemoId> = new Set([
	'visualizer-synced',
	'notification-preview',
	'notification-sounds',
	'pomodoro-reminder',
	'pomodoro-break-progress',
	'pomodoro-cycle-reset',
	'prayer-reminders'
]);

function demo(feature: Feature, id: DemoId, label: string, description: string): Demo {
	return {
		feature,
		id,
		label,
		description,
		path: `wi-notch/demos/${id}.mp4`,
		hasAudio: audioDemos.has(id)
	};
}

export const demos = [
	demo(
		'Overview',
		'page-navigation',
		'Page navigation',
		'Switch between the Music, Prayer Times, and Pomodoro views using the arrows on either side of the notch.'
	),
	demo(
		'Overview',
		'clock-expansion',
		'Clock expansion',
		'Hover over the compact clock at the top of the display to open the notch.'
	),
	demo(
		'Overview',
		'calendar',
		'Calendar',
		'Click the date in the notch to open a calendar and browse nearby months.'
	),
	demo(
		'Overview',
		'minimal-modes',
		'Minimal modes',
		'See how the compact notch changes with the different minimal display modes.'
	),
	demo(
		'Media & volume',
		'music-controls',
		'Music controls',
		'See the track, album art and progress, and control playback for a supported Windows media session.'
	),
	demo(
		'Media & volume',
		'visualizer-loop',
		'Visualizer',
		'Watch the animated bars on the compact notch while music plays.'
	),
	demo(
		'Media & volume',
		'visualizer-synced',
		'Synced visualizer',
		'See all five bars respond to audio when Sync visualizer is enabled.'
	),
	demo(
		'Media & volume',
		'volume-hud',
		'Volume overlay',
		'See the volume level and mute state as you adjust system audio.'
	),
	demo(
		'Notifications',
		'notification-preview',
		'Notification preview',
		'See an incoming notification appear in the notch and fade back to the clock.'
	),
	demo(
		'Notifications',
		'notification-center',
		'Notification center',
		'Open the bell to browse notifications, dismiss them individually, or select Clear all.'
	),
	demo(
		'Notifications',
		'notification-sounds',
		'Notification sounds',
		'Toggle alert sounds independently, preview a sound, or choose a custom WAV file.'
	),
	demo(
		'Pomodoro',
		'pomodoro-timer',
		'Focus timer',
		'Start a 25-minute focus session and check the countdown in the notch.'
	),
	demo(
		'Pomodoro',
		'pomodoro-sessions',
		'Named sessions',
		'Choose a named focus session from the Pomodoro menu.'
	),
	demo(
		'Pomodoro',
		'pomodoro-session-settings',
		'Session settings',
		'Manage the names available in the Pomodoro session menu.'
	),
	demo(
		'Pomodoro',
		'pomodoro-reminder',
		'End-of-session prompt',
		'Choose what to start next when a session finishes.'
	),
	demo(
		'Pomodoro',
		'pomodoro-break-progress',
		'Break progress',
		'Follow the progress dots through short breaks between focus sessions.'
	),
	demo(
		'Pomodoro',
		'pomodoro-cycle-reset',
		'Cycle reset',
		'See the focus cycle reset for a long break after the fourth round.'
	),
	demo(
		'Prayer times',
		'prayer-times',
		'Prayer schedule',
		'Check the current prayer period and see the day’s times from Fajr through Isha.'
	),
	demo(
		'Prayer times',
		'prayer-city-picker',
		'City picker',
		'Search for a city to set your local prayer times.'
	),
	demo(
		'Prayer times',
		'prayer-reminders',
		'Prayer reminders',
		'See a prayer reminder appear in the compact notch.'
	),
	demo(
		'Prayer times',
		'prayer-reminder-settings',
		'Reminder settings',
		'Choose a reminder ten minutes before prayer or when the prayer period begins.'
	),
	demo(
		'Customization',
		'page-order-settings',
		'Page order',
		'Reorder or hide Music, Prayer Times, and Pomodoro in General settings.'
	),
	demo(
		'Customization',
		'appearance-preview',
		'Appearance preview',
		'See how background and corner settings change the look of the notch.'
	),
	demo(
		'Customization',
		'appearance-settings',
		'Appearance settings',
		'Choose the notch background and adjust its corner rounding in Settings.'
	),
	demo(
		'Customization',
		'display-position',
		'Display position',
		'See the notch move when you adjust its vertical position.'
	),
	demo(
		'Customization',
		'display-settings',
		'Display settings',
		'Choose which monitor shows the notch and adjust its distance from the top edge.'
	),
	demo(
		'Customization',
		'animation-settings',
		'Animation settings',
		'Set separate durations for when the notch expands and shrinks.'
	),
	demo(
		'Customization',
		'animation-timing',
		'Animation timing',
		'Watch how the timing settings change the notch’s expansion and shrink animations.'
	)
];
