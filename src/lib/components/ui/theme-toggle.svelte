<script lang="ts">
	import { theme, type Theme } from '$lib/stores/theme-store';
	import { Button } from '$lib/components/ui/button';
	import { onMount } from 'svelte';

	// Icon components as inline SVGs
	const SunIcon = () => `
		<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<circle cx="12" cy="12" r="5"/>
			<path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72l1.42-1.42"/>
		</svg>
	`;

	const MoonIcon = () => `
		<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
		</svg>
	`;

	let currentTheme: Theme = 'light';

	// Subscribe to theme changes
	$: currentTheme = $theme;

	onMount(() => {
		// Initialize theme on component mount
		theme.initialize();
	});

	const handleToggle = () => {
		theme.toggle();
	};

	// Determine button props based on current theme
	$: buttonProps = {
		variant: 'ghost' as const,
		size: 'sm' as const,
		class: 'h-9 w-9 px-0'
	};

	$: ariaLabel = currentTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
	$: iconHtml = currentTheme === 'light' ? SunIcon() : MoonIcon();
</script>

<Button {...buttonProps} onclick={handleToggle} aria-label={ariaLabel} title={ariaLabel}>
	<span class="sr-only">{ariaLabel}</span>
	{@html iconHtml}
</Button>

<style>
	:global(.theme-toggle-enter) {
		animation: theme-toggle-enter 0.2s ease-out;
	}

	:global(.theme-toggle-exit) {
		animation: theme-toggle-exit 0.2s ease-out;
	}

	@keyframes theme-toggle-enter {
		from {
			transform: rotate(-90deg) scale(0);
			opacity: 0;
		}
		to {
			transform: rotate(0deg) scale(1);
			opacity: 1;
		}
	}

	@keyframes theme-toggle-exit {
		from {
			transform: rotate(0deg) scale(1);
			opacity: 1;
		}
		to {
			transform: rotate(90deg) scale(0);
			opacity: 0;
		}
	}
</style>
