<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import { authActions, isAuthenticated } from '$lib/auth/auth-store';
	import { theme } from '$lib/stores/theme-store';
	import LoginButton from '$lib/components/auth/LoginButton.svelte';
	import { Button } from '$lib/components/ui/button';
	import ThemeToggle from '$lib/components/ui/theme-toggle.svelte';
	import { page } from '$app/stores';

	let { children } = $props();

	onMount(async () => {
		await authActions.initialize();
		theme.initialize();
	});

	// Check if we're on an app page
	const isAppPage = $derived($page.route.id?.startsWith('/app'));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="min-h-screen bg-background">
	{#if isAppPage}
		<header class="border-b bg-card shadow-sm">
			<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div class="flex h-16 items-center justify-between">
					<div class="flex items-center space-x-8">
						<h1 class="text-xl font-semibold text-foreground">MSAL Authentication Demo</h1>
						{#if $isAuthenticated}
							<nav class="flex space-x-4">
								<a href="/app" class="text-sm font-medium text-muted-foreground hover:text-primary">
									Dashboard
								</a>
								<a
									href="/app/profile"
									class="text-sm font-medium text-muted-foreground hover:text-primary"
								>
									Profile
								</a>
								<a
									href="/app/api-test"
									class="text-sm font-medium text-muted-foreground hover:text-primary"
								>
									API Test
								</a>
							</nav>
						{/if}
					</div>
					<div class="flex items-center gap-2">
						<ThemeToggle />
						<LoginButton />
					</div>
				</div>
			</div>
		</header>

		<main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
			{@render children?.()}
		</main>
	{:else}
		<!-- Landing page layout - no header, full screen -->
		{@render children?.()}
	{/if}
</div>
