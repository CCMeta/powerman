const isBrowser = typeof window !== 'undefined';

/** @typedef {'neutral' | 'blue' | 'emerald' | 'amber' | 'violet'} ThemeColor */

/** @type {Array<{ id: ThemeColor; label: string; dot: string }>} */
export const THEME_COLORS = [
	{ id: 'neutral', label: '默认', dot: 'bg-neutral-800 dark:bg-neutral-200' },
	{ id: 'blue', label: '科技蓝', dot: 'bg-blue-600' },
	{ id: 'emerald', label: '能源绿', dot: 'bg-emerald-600' },
	{ id: 'amber', label: '电力橙', dot: 'bg-orange-600' },
	{ id: 'violet', label: '紫罗兰', dot: 'bg-violet-600' }
];

const COLOR_KEY = 'powerman-theme-color';
const DARK_KEY = 'powerman-theme-dark';

function createTheme() {
	/** @type {ThemeColor} */
	let color = $state('blue');
	let dark = $state(false);

	function apply() {
		if (!isBrowser) return;
		const root = document.documentElement;
		root.dataset.theme = color;
		root.classList.toggle('dark', dark);
	}

	if (isBrowser) {
		const savedColor = localStorage.getItem(COLOR_KEY);
		if (savedColor && THEME_COLORS.some((c) => c.id === savedColor)) {
			color = /** @type {ThemeColor} */ (savedColor);
		}
		const savedDark = localStorage.getItem(DARK_KEY);
		dark =
			savedDark !== null
				? savedDark === 'true'
				: window.matchMedia('(prefers-color-scheme: dark)').matches;
		apply();
	}

	/** @param {ThemeColor} next */
	function setColor(next) {
		color = next;
		if (isBrowser) localStorage.setItem(COLOR_KEY, next);
		apply();
	}

	/** @param {boolean} next */
	function setDark(next) {
		dark = next;
		if (isBrowser) localStorage.setItem(DARK_KEY, String(dark));
		apply();
	}

	function toggleDark() {
		setDark(!dark);
	}

	return {
		get color() {
			return color;
		},
		get dark() {
			return dark;
		},
		setColor,
		setDark,
		toggleDark
	};
}

export const theme = createTheme();
