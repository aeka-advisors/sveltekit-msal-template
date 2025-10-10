<script lang="ts">
	import { isAuthenticated, isLoading } from '$lib/auth/auth-store';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		// Redirect to home if not authenticated
		if (!$isLoading && !$isAuthenticated) {
			goto('/');
		}
	});

	// Watch for authentication changes
	$effect(() => {
		if (!$isLoading && !$isAuthenticated) {
			goto('/');
		}
	});
</script>

{#if $isLoading}
	<div class="flex min-h-[60vh] items-center justify-center">
		<div class="flex items-center gap-3">
			<div class="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
			<span class="text-lg text-muted-foreground">Loading...</span>
		</div>
	</div>
{:else if $isAuthenticated}
	{@render children?.()}
{:else}
	<div class="flex min-h-[60vh] items-center justify-center">
		<div class="text-center">
			<h2 class="mb-4 text-2xl font-bold text-foreground">Authentication Required</h2>
			<p class="text-muted-foreground">Redirecting to login...</p>
		</div>
	</div>
{/if}
