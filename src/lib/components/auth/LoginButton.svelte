<script lang="ts">
	import { isAuthenticated, isLoading, userDisplayName, authActions } from '$lib/auth/auth-store';
	import { Button } from '$lib/components/ui/button';

	async function handleLogin() {
		await authActions.loginPopup();
	}

	async function handleLogout() {
		await authActions.logout();
	}
</script>

<div class="flex items-center gap-4">
	{#if $isLoading}
		<div class="flex items-center gap-2">
			<div
				class="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"
			></div>
			<span class="text-sm text-gray-600">Loading...</span>
		</div>
	{:else if $isAuthenticated}
		<div class="flex items-center gap-4">
			<span class="text-sm font-medium text-gray-700">
				Welcome, {$userDisplayName}!
			</span>
			<Button variant="outline" onclick={handleLogout}>Sign Out</Button>
		</div>
	{:else}
		<Button onclick={handleLogin}>Sign In with Microsoft</Button>
	{/if}
</div>
