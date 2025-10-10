import { browser } from '$app/environment';
import { writable } from 'svelte/store';

// Define theme types
export type Theme = 'light' | 'dark';

// Default theme
const defaultTheme: Theme = 'light';

// Get initial theme from localStorage or use default
const getInitialTheme = (): Theme => {
	if (!browser) return defaultTheme;

	try {
		const stored = localStorage.getItem('theme');
		if (stored === 'light' || stored === 'dark') {
			return stored;
		}

		// Check for system preference if no stored theme
		if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
			return 'dark';
		}
	} catch (error) {
		console.warn('Error reading theme from localStorage:', error);
	}

	return defaultTheme;
};

// Create the theme store
const createThemeStore = () => {
	const { subscribe, set, update } = writable<Theme>(getInitialTheme());

	return {
		subscribe,
		// Toggle between light and dark
		toggle: () => {
			update((current) => {
				const newTheme = current === 'light' ? 'dark' : 'light';

				if (browser) {
					try {
						localStorage.setItem('theme', newTheme);
						// Apply theme class to document
						if (newTheme === 'dark') {
							document.documentElement.classList.add('dark');
						} else {
							document.documentElement.classList.remove('dark');
						}
					} catch (error) {
						console.warn('Error saving theme to localStorage:', error);
					}
				}

				return newTheme;
			});
		},
		// Set specific theme
		set: (theme: Theme) => {
			set(theme);

			if (browser) {
				try {
					localStorage.setItem('theme', theme);
					// Apply theme class to document
					if (theme === 'dark') {
						document.documentElement.classList.add('dark');
					} else {
						document.documentElement.classList.remove('dark');
					}
				} catch (error) {
					console.warn('Error saving theme to localStorage:', error);
				}
			}
		},
		// Initialize theme (call this on app startup)
		initialize: () => {
			if (!browser) return;

			const theme = getInitialTheme();
			set(theme);

			// Apply initial theme class to document
			if (theme === 'dark') {
				document.documentElement.classList.add('dark');
			} else {
				document.documentElement.classList.remove('dark');
			}

			// Listen for system theme changes
			const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
			const handleChange = (e: MediaQueryListEvent) => {
				// Only update if no theme is stored (respecting user preference)
				if (!localStorage.getItem('theme')) {
					const systemTheme = e.matches ? 'dark' : 'light';
					set(systemTheme);
					if (systemTheme === 'dark') {
						document.documentElement.classList.add('dark');
					} else {
						document.documentElement.classList.remove('dark');
					}
				}
			};

			mediaQuery.addEventListener('change', handleChange);

			// Return cleanup function
			return () => {
				mediaQuery.removeEventListener('change', handleChange);
			};
		}
	};
};

// Export the theme store
export const theme = createThemeStore();
