<script lang="ts">
	import { isAuthenticated, isLoading } from '$lib/auth/auth-store';
	import { authActions } from '$lib/auth/auth-store';
	import { Button } from '$lib/components/ui/button';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { goto } from '$app/navigation';

	async function handleLogin() {
		try {
			await authActions.loginPopup();
			// Redirect to app after successful login
			goto('/app');
		} catch (error) {
			console.error('Login failed:', error);
		}
	}

	// If already authenticated, redirect to app
	$effect(() => {
		if ($isAuthenticated && !$isLoading) {
			goto('/app');
		}
	});
</script>

<svelte:head>
	<title>MSAL Auth Demo - Welcome</title>
	<meta name="description" content="Microsoft Authentication Library demo with SvelteKit" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
	<div class="container mx-auto px-4 py-16">
		<div class="mx-auto max-w-4xl text-center">
			<!-- Hero Section -->
			<div class="mb-16">
				<h1 class="mb-6 text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl">
					Welcome to <span class="text-blue-600">MSAL Demo</span>
				</h1>
				<p class="mx-auto mb-8 max-w-2xl text-xl leading-8 text-gray-600">
					Experience seamless Microsoft authentication with our SvelteKit integration. Secure, fast,
					and enterprise-ready.
				</p>
			</div>

			<!-- Authentication Card -->
			<div class="mb-16">
				<Card class="mx-auto max-w-md shadow-lg">
					<CardHeader>
						<CardTitle class="text-2xl">Get Started</CardTitle>
						<CardDescription>
							Sign in with your Microsoft account to access the application
						</CardDescription>
					</CardHeader>
					<CardContent class="space-y-6">
						{#if $isLoading}
							<div class="flex items-center justify-center gap-3">
								<div
									class="h-6 w-6 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"
								></div>
								<span class="text-gray-600">Initializing...</span>
							</div>
						{:else}
							<Button onclick={handleLogin} class="w-full" size="lg">
								<svg
									class="mr-2 h-5 w-5"
									viewBox="0 0 23 23"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M11 0H0v11h11V0zM23 0H12v11h11V0zM11 12H0v11h11V12zM23 12H12v11h11V12z"
										fill="currentColor"
									/>
								</svg>
								Sign in with Microsoft
							</Button>
						{/if}

						<div class="text-sm text-gray-500">
							<p>✓ Secure OAuth 2.0 authentication</p>
							<p>✓ Enterprise-grade security</p>
							<p>✓ Single sign-on (SSO) support</p>
						</div>
					</CardContent>
				</Card>
			</div>

			<!-- Features Section -->
			<div class="grid grid-cols-1 gap-8 md:grid-cols-3">
				<Card class="border-blue-200 bg-white/70 backdrop-blur-sm">
					<CardHeader>
						<CardTitle class="flex items-center gap-2 text-lg">
							<div class="rounded-full bg-blue-100 p-2">
								<svg
									class="h-5 w-5 text-blue-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
									/>
								</svg>
							</div>
							Secure Authentication
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p class="text-sm text-gray-600">
							Built with Microsoft Authentication Library (MSAL) for enterprise-grade security and
							compliance.
						</p>
					</CardContent>
				</Card>

				<Card class="border-green-200 bg-white/70 backdrop-blur-sm">
					<CardHeader>
						<CardTitle class="flex items-center gap-2 text-lg">
							<div class="rounded-full bg-green-100 p-2">
								<svg
									class="h-5 w-5 text-green-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M13 10V3L4 14h7v7l9-11h-7z"
									/>
								</svg>
							</div>
							Fast & Modern
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p class="text-sm text-gray-600">
							Powered by SvelteKit for lightning-fast performance and excellent developer
							experience.
						</p>
					</CardContent>
				</Card>

				<Card class="border-purple-200 bg-white/70 backdrop-blur-sm">
					<CardHeader>
						<CardTitle class="flex items-center gap-2 text-lg">
							<div class="rounded-full bg-purple-100 p-2">
								<svg
									class="h-5 w-5 text-purple-600"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
							</div>
							Production Ready
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p class="text-sm text-gray-600">
							Complete with token validation, protected routes, and comprehensive error handling.
						</p>
					</CardContent>
				</Card>
			</div>
		</div>
	</div>
</div>
