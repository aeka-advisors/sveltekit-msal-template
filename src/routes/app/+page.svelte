<script lang="ts">
	import { isAuthenticated, isLoading } from '$lib/auth/auth-store';
	import UserInfo from '$lib/components/auth/UserInfo.svelte';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
</script>

<div class="space-y-8">
	<div class="text-center">
		<h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
			MSAL Authentication Demo
		</h1>
		<p class="mt-6 text-lg leading-8 text-muted-foreground">
			A simple demonstration of Microsoft Authentication Library (MSAL) integration with SvelteKit
		</p>
	</div>

	{#if $isLoading}
		<div class="flex justify-center">
			<div class="flex items-center gap-2">
				<div class="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
				<span class="text-lg text-muted-foreground">Initializing authentication...</span>
			</div>
		</div>
	{:else if $isAuthenticated}
		<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
			<div>
				<UserInfo />
			</div>
			<div>
				<Card>
					<CardHeader>
						<CardTitle>Authentication Status</CardTitle>
						<CardDescription>You are successfully authenticated with Microsoft</CardDescription>
					</CardHeader>
					<CardContent>
						<div class="space-y-4">
							<div class="flex items-center gap-2">
								<div class="h-3 w-3 rounded-full bg-green-500"></div>
								<span class="text-sm font-medium">Authenticated</span>
							</div>
							<p class="text-sm text-gray-600">
								You can now access protected resources and Microsoft Graph APIs.
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	{:else}
		<div class="text-center">
			<Card class="mx-auto max-w-md">
				<CardHeader>
					<CardTitle>Sign In Required</CardTitle>
					<CardDescription>Please sign in with your Microsoft account to continue</CardDescription>
				</CardHeader>
				<CardContent>
					<div class="space-y-4">
						<div class="flex items-center justify-center gap-2">
							<div class="h-3 w-3 rounded-full bg-gray-400"></div>
							<span class="text-sm font-medium">Not Authenticated</span>
						</div>
						<p class="text-sm text-gray-600">
							Click the "Sign In with Microsoft" button in the header to authenticate.
						</p>
					</div>
				</CardContent>
			</Card>
		</div>
	{/if}

	<div class="mt-12">
		<Card>
			<CardHeader>
				<CardTitle>Setup Instructions</CardTitle>
				<CardDescription>
					To get this authentication working, you'll need to configure your Azure AD app
					registration
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div class="space-y-4">
					<div>
						<h3 class="text-sm font-semibold">1. Configure Environment Variables</h3>
						<p class="mt-1 text-sm text-gray-600">
							Copy <code class="rounded bg-gray-100 px-1">.env.example</code> to
							<code class="rounded bg-gray-100 px-1">.env</code> and update:
						</p>
						<ul class="mt-2 ml-4 space-y-1 text-sm text-gray-600">
							<li>
								• <code class="rounded bg-gray-100 px-1">PUBLIC_MSAL_CLIENT_ID</code> with your Azure
								AD app's client ID
							</li>
							<li>
								• <code class="rounded bg-gray-100 px-1">PUBLIC_MSAL_AUTHORITY</code> with your Azure
								AD tenant authority URL
							</li>
						</ul>
					</div>
					<div>
						<h3 class="text-sm font-semibold">2. Azure AD App Registration</h3>
						<p class="mt-1 text-sm text-gray-600">
							Ensure your app registration has <code class="rounded bg-gray-100 px-1"
								>http://localhost:3000</code
							>
							configured as a redirect URI for Single Page Applications (SPA).
						</p>
					</div>
				</div>
			</CardContent>
		</Card>
	</div>
</div>
