<script lang="ts">
	import ApiTestDashboard from '$lib/components/ApiTestDashboard.svelte';
</script>

<svelte:head>
	<title>API Testing - MSAL Demo</title>
</svelte:head>

<div class="space-y-6">
	<div>
		<h1 class="text-3xl font-bold text-gray-900">API Testing</h1>
		<p class="mt-2 text-gray-600">Test MSAL token validation and protected API endpoints</p>
	</div>

	<ApiTestDashboard />
</div>
