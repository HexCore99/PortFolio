import type { AssetPath } from '$app/types';
export type Project = {
	id: string;
	title: string;
	summary: string;
	detail: string;
	category: string;
	tags: string[];
	repositoryUrl: string;
	repositoryLabel?: string;
	releaseUrl?: string;
	image?: { src: AssetPath; alt: string; width: number; height: number };
	featured: boolean;
	additional?: boolean;
	visual?: 'judge' | 'archive' | 'notch';
};

export const profile = {
	name: 'Siabul Hassan',
	role: 'Software Developer',
	email: 'siabulhassan@gmail.com',
	github: 'https://github.com/HexCore99/',
	linkedin: 'https://www.linkedin.com/in/siabul-hassan/'
};

export const projects: Project[] = [
	{
		id: 'hexnotch',
		title: 'HexNotch',
		category: 'Windows 11 · Desktop',
		summary:
			'Hover over a notch at the top of your Windows 11 desktop to search files, move them between apps, adjust system controls or control music.',
		detail:
			'I built the interface in Rust with GPUI. File indexing runs in the background, and Windows media sessions let the notch control the active player.',
		tags: ['Rust', 'GPUI', 'Windows APIs', 'SQLite'],
		repositoryUrl: 'https://github.com/HexCore99/hexnotch',
		releaseUrl: 'https://github.com/HexCore99/hexnotch/releases/latest',
		featured: true,
		visual: 'notch'
	},
	{
		id: 'taskora',
		title: 'Taskora',
		category: 'Desktop · Productivity',
		summary: 'Kanban for focused personal work.',
		detail:
			'Projects, boards, and task details in one desktop workspace. Built with a Rust backend and SQLite storage to keep your work on your own device.',
		tags: ['Tauri 2', 'Rust', 'React', 'SQLite', 'Zustand'],
		repositoryUrl: 'https://github.com/HexCore99/Taskora',
		releaseUrl: 'https://github.com/HexCore99/Taskora/releases/latest',
		image: {
			src: 'projects/taskora.png',
			alt: 'Taskora desktop app with a project sidebar and Todo, In Progress, and Completed Kanban columns.',
			width: 1715,
			height: 1022
		},
		featured: false
	},
	{
		id: 'wholocks',
		title: 'WhoLocks',
		category: 'Windows · Developer utility',
		summary: 'Find the process standing between you and your files.',
		detail:
			'A Windows utility that identifies processes locking files or folders, with File Explorer integration and both CLI and GUI workflows.',
		tags: ['Rust', 'GPUI', 'Windows', 'File-system tools', 'CLI', 'Desktop'],
		repositoryUrl: 'https://github.com/HexCore99/wholocks',
		releaseUrl: 'https://github.com/HexCore99/wholocks/releases/latest',
		image: {
			src: 'projects/wholocks.png',
			alt: 'WhoLocks showing process names, file paths, and process IDs for a selected folder in Windows File Explorer.',
			width: 1113,
			height: 701
		},
		featured: false
	},
	{
		id: 'quickjudge',
		title: 'QuickJudge',
		category: 'Full-stack · Competitive programming',
		summary: 'From a programming problem to a judged submission.',
		detail:
			'A full-stack online judge and programming-contest platform with problem sets, submissions, leaderboards, and authenticated student and admin workflows.',
		tags: ['React', 'Express', 'MySQL', 'Redux Toolkit', 'JWT'],
		repositoryUrl: 'https://github.com/HexCore99/QuickJudge',
		image: {
			src: 'projects/quickjudge.png',
			alt: 'QuickJudge contest submissions page showing programming submissions and their verdicts.',
			width: 1870,
			height: 994
		},
		featured: false
	},
	{
		id: 'movies',
		title: 'Neural Movie Recommender',
		category: 'Machine learning · Movie discovery',
		summary: 'Connecting learned preferences with the next movie.',
		detail:
			'A movie discovery app powered by neural collaborative filtering. A TensorFlow/Keras model connects to a Flask API and Next.js interface for browsing and recommendations.',
		tags: ['Python', 'TensorFlow/Keras', 'Flask', 'Next.js'],
		repositoryUrl: 'https://github.com/HexCore99/neural-movie-recommender',
		image: {
			src: 'projects/movies.png',
			alt: 'Neural Movie Recommender browser with a title search and movie cards for Toy Story, Jumanji, Grumpier Old Men, and Waiting to Exhale.',
			width: 1900,
			height: 945
		},
		featured: false
	},
	{
		id: 'hexsolve',
		title: 'HexSolve',
		category: 'Learning resource · Problem solving',
		summary: 'A growing archive of programming solutions and core CS practice.',
		detail:
			'Organized solutions across loops, arrays, strings, functions, pointers, structures, recursion, sorting, searching, linked lists, and graphs.',
		tags: ['C', 'C++', 'Data Structures', 'Algorithms', 'Problem Solving'],
		repositoryUrl: 'https://hexcore99.github.io/',
		repositoryLabel: 'Explore solutions',
		image: {
			src: 'projects/hexsolve.png',
			alt: 'HexSolve programming solutions site showing a loop problem, sample input and output, C solution code, and topic navigation.',
			width: 1381,
			height: 827
		},
		featured: false
	},
	{
		id: 'color-picker',
		title: 'Color Picker',
		category: 'Windows · Desktop utility',
		summary:
			'Sample a color from anywhere on screen, adjust its RGB sliders, and copy the result as HEX, RGB, HSL, or HSV.',
		detail: '',
		tags: ['Rust', 'GPUI', 'Windows'],
		repositoryUrl: 'https://github.com/HexCore99/color-picker',
		image: {
			src: 'projects/color-picker.png',
			alt: 'Color Picker showing a blue swatch, RGB sliders, and values in four color formats.',
			width: 704,
			height: 386
		},
		featured: false,
		additional: true
	},
	{
		id: 'snake',
		title: 'Don’t Be a Snake',
		category: 'Game development',
		summary:
			'A C++/raylib game with gameplay states, sound, scoring, and Windows and Linux builds.',
		detail: '',
		tags: ['C++', 'raylib', 'Windows / Linux'],
		repositoryUrl: 'https://github.com/HexCore99/Snake-Game',
		image: {
			src: 'projects/snake.png',
			alt: 'Don’t Be a Snake gameplay showing the snake and food on a dark tiled grid, with the score in the corner.',
			width: 1204,
			height: 805
		},
		featured: false,
		additional: true
	},
	{
		id: 'clock',
		title: '7 Segment Digital Clock',
		category: 'Graphics programming',
		summary:
			'A C++/raylib clock with custom seven-segment rendering and a real-time, 12-hour display.',
		detail: '',
		tags: ['C++', 'raylib', 'Custom rendering'],
		repositoryUrl: 'https://github.com/HexCore99/digital_clock',
		image: {
			src: 'projects/clock.png',
			alt: 'Digital Clock application displaying the time in custom red seven-segment digits on a black background.',
			width: 805,
			height: 477
		},
		featured: false,
		additional: true
	}
];

export const skills = [
	{ title: 'Languages', items: ['Rust', 'TypeScript', 'JavaScript', 'Python', 'C', 'C++', 'Java'] },
	{
		title: 'Frontend',
		items: ['SvelteKit', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'Zustand', 'React Router']
	},
	{ title: 'Desktop & graphics', items: ['GPUI', 'Tauri 2', 'raylib'] },
	{ title: 'Backend & databases', items: ['Express', 'Flask', 'MySQL', 'SQLite', 'JWT'] },
	{ title: 'Machine learning', items: ['TensorFlow/Keras'] }
] as const;

export const experience = {
	role: 'Undergraduate Assistant (UGA)',
	institution: 'United International University',
	department: 'Department of Computer Science & Engineering',
	course: 'Data Structures and Algorithms I & II',
	description:
		'Support students with data structures, algorithms, C/C++ programming, debugging, and problem solving through regular consultations. Have mentored approximately 80 students across two trimesters.',
	responsibilities: [
		'Assist students with data structures, algorithms and their implementation.',
		'Help diagnose and debug C/C++ programming problems.',
		'Conduct consultations and provide academic support alongside faculty.'
	],
	tags: ['C', 'C++', 'Data Structures', 'Algorithms']
};

export const education = {
	institution: 'United International University',
	degree: 'B.Sc. in Computer Science & Engineering',
	dates: 'Aug 2023 — Expected January–February 2028',
	trimester: '10th Trimester',
	description:
		'Currently pursuing my undergraduate degree with a focus on software engineering and modern web development.',
	coursework: ['Data Structures & Algorithms', 'OOP', 'Database Systems', 'Microprocessors'],
	scholarship: 'Multiple 25% and 50% scholarships awarded during my studies.'
};
