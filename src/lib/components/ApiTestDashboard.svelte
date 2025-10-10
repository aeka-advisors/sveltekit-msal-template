<script lang="ts">
	import { apiClient } from '$lib/auth/api-client';
	import { isAuthenticated } from '$lib/auth/auth-store';
	import { Button } from '$lib/components/ui/button';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';

	let tokenValidation: any = $state(null);
	let protectedData: any = $state(null);
	let userProfile: any = $state(null);
	let loading = $state(false);
	let error = $state('');

	async function validateToken() {
		loading = true;
		error = '';
		try {
			const response = await apiClient.validateToken();
			if (response.success) {
				tokenValidation = response.data;
			} else {
				error = response.error || 'Token validation failed';
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'Unknown error';
		} finally {
			loading = false;
		}
	}

	async function fetchProtectedData() {
		loading = true;
		error = '';
		try {
			const response = await apiClient.getProtectedData();
			if (response.success) {
				protectedData = response.data;
			} else {
				error = response.error || 'Failed to fetch protected data';
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'Unknown error';
		} finally {
			loading = false;
		}
	}

	async function fetchUserProfile() {
		loading = true;
		error = '';
		try {
			const response = await apiClient.getUserProfile();
			if (response.success) {
				userProfile = response.data;
			} else {
				error = response.error || 'Failed to fetch user profile';
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'Unknown error';
		} finally {
			loading = false;
		}
	}

	function clearResults() {
		tokenValidation = null;
		protectedData = null;
		userProfile = null;
		error = '';
	}
</script>

{#if $isAuthenticated}
	<div class="space-y-6">
		<Card>
			<CardHeader>
				<CardTitle>API Testing Dashboard</CardTitle>
				<CardDescription>
					Test the MSAL token validation and protected API endpoints
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div class="flex flex-wrap gap-4">
					<Button onclick={validateToken} disabled={loading}>
						{loading ? 'Validating...' : 'Validate Token'}
					</Button>
					<Button onclick={fetchProtectedData} disabled={loading}>
						{loading ? 'Loading...' : 'Fetch Protected Data'}
					</Button>
					<Button onclick={fetchUserProfile} disabled={loading}>
						{loading ? 'Loading...' : 'Fetch User Profile'}
					</Button>
					<Button variant="outline" onclick={clearResults}>Clear Results</Button>
				</div>
			</CardContent>
		</Card>

		{#if error}
			<Card>
				<CardHeader>
					<CardTitle class="text-destructive">Error</CardTitle>
				</CardHeader>
				<CardContent>
					<p class="text-destructive">{error}</p>
				</CardContent>
			</Card>
		{/if}

		{#if tokenValidation}
			<Card>
				<CardHeader>
					<CardTitle>Token Validation Result</CardTitle>
					<Badge variant={tokenValidation.valid ? 'default' : 'destructive'}>
						{tokenValidation.valid ? 'Valid' : 'Invalid'}
					</Badge>
				</CardHeader>
				<CardContent>
					<pre
						class="overflow-auto rounded bg-muted p-4 text-sm text-muted-foreground">{JSON.stringify(
							tokenValidation,
							null,
							2
						)}</pre>
				</CardContent>
			</Card>
		{/if}

		{#if protectedData}
			<Card>
				<CardHeader>
					<CardTitle>Protected Data Response</CardTitle>
					<CardDescription>Data from protected API endpoint</CardDescription>
				</CardHeader>
				<CardContent>
					<div class="space-y-4">
						<div>
							<h4 class="font-medium">Message:</h4>
							<p>{protectedData.message}</p>
						</div>
						{#if protectedData.protectedData}
							<div>
								<h4 class="font-medium">Secret Value:</h4>
								<p class="rounded bg-secondary p-2 text-secondary-foreground">
									{protectedData.protectedData.secretValue}
								</p>
							</div>
							<div>
								<h4 class="font-medium">Personalized Data:</h4>
								<p class="rounded bg-accent p-2 text-accent-foreground">
									{protectedData.protectedData.userSpecificData}
								</p>
							</div>
						{/if}
						<details>
							<summary class="cursor-pointer font-medium">Full Response</summary>
							<pre
								class="mt-2 overflow-auto rounded bg-muted p-4 text-sm text-muted-foreground">{JSON.stringify(
									protectedData,
									null,
									2
								)}</pre>
						</details>
					</div>
				</CardContent>
			</Card>
		{/if}

		{#if userProfile}
			<Card>
				<CardHeader>
					<CardTitle>User Profile from API</CardTitle>
					<CardDescription>Profile data fetched from protected endpoint</CardDescription>
				</CardHeader>
				<CardContent>
					<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
						<div>
							<h4 class="font-medium text-muted-foreground">Basic Info</h4>
							<div class="mt-2 space-y-2">
								<p><strong>Name:</strong> {userProfile.userProfile?.displayName || 'N/A'}</p>
								<p><strong>Email:</strong> {userProfile.userProfile?.email || 'N/A'}</p>
								<p><strong>ID:</strong> {userProfile.userProfile?.id || 'N/A'}</p>
							</div>
						</div>
						<div>
							<h4 class="font-medium text-muted-foreground">Work Info</h4>
							<div class="mt-2 space-y-2">
								<p><strong>Job Title:</strong> {userProfile.userProfile?.jobTitle || 'N/A'}</p>
								<p><strong>Department:</strong> {userProfile.userProfile?.department || 'N/A'}</p>
								<p><strong>Company:</strong> {userProfile.userProfile?.companyName || 'N/A'}</p>
							</div>
						</div>
					</div>
					<details class="mt-4">
						<summary class="cursor-pointer font-medium">Full Profile Response</summary>
						<pre
							class="mt-2 overflow-auto rounded bg-muted p-4 text-sm text-muted-foreground">{JSON.stringify(
								userProfile,
								null,
								2
							)}</pre>
					</details>
				</CardContent>
			</Card>
		{/if}
	</div>
{:else}
	<Card>
		<CardHeader>
			<CardTitle>Authentication Required</CardTitle>
			<CardDescription>Please sign in to test the API endpoints</CardDescription>
		</CardHeader>
		<CardContent>
			<p>You need to be authenticated to test the protected API endpoints.</p>
		</CardContent>
	</Card>
{/if}
