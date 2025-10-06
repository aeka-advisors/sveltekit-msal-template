<script lang="ts">
	import { isAuthenticated, isLoading, userProfile, currentUser } from '$lib/auth/auth-store';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	onMount(() => {
		if (!$isLoading && !$isAuthenticated) {
			goto('/');
		}
	});
</script>

<svelte:head>
	<title>Profile - MSAL Demo</title>
</svelte:head>

{#if $isLoading}
	<div class="flex min-h-64 items-center justify-center">
		<div class="flex items-center gap-2">
			<div
				class="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"
			></div>
			<span class="text-lg text-gray-600">Loading profile...</span>
		</div>
	</div>
{:else if !$isAuthenticated}
	<div class="py-12 text-center">
		<Card class="mx-auto max-w-md">
			<CardHeader>
				<CardTitle>Access Denied</CardTitle>
				<CardDescription>You must be signed in to view this page</CardDescription>
			</CardHeader>
			<CardContent>
				<p class="text-sm text-gray-600">
					Please sign in with your Microsoft account to access your profile.
				</p>
			</CardContent>
		</Card>
	</div>
{:else}
	<div class="space-y-6">
		<div>
			<h1 class="text-3xl font-bold text-gray-900">User Profile</h1>
			<p class="mt-2 text-gray-600">
				This is a protected page that requires authentication to access.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
			<Card>
				<CardHeader>
					<CardTitle>Basic Information</CardTitle>
					<CardDescription>Your Microsoft account details</CardDescription>
				</CardHeader>
				<CardContent class="space-y-4">
					<div>
						<h4 class="text-sm font-medium text-gray-500">Display Name</h4>
						<p class="text-lg font-semibold">
							{$userProfile?.displayName || $currentUser?.name || 'N/A'}
						</p>
					</div>

					<div>
						<h4 class="text-sm font-medium text-gray-500">Email</h4>
						<p class="text-sm">
							{$userProfile?.mail ||
								$userProfile?.userPrincipalName ||
								$currentUser?.username ||
								'N/A'}
						</p>
					</div>

					{#if $userProfile?.id}
						<div>
							<h4 class="text-sm font-medium text-gray-500">User ID</h4>
							<p class="font-mono text-xs text-gray-600">{$userProfile.id}</p>
						</div>
					{/if}

					<div>
						<h4 class="text-sm font-medium text-gray-500">Account Type</h4>
						<Badge variant="secondary" class="mt-1">
							{$currentUser?.tenantId ? 'Organizational' : 'Personal'}
						</Badge>
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Work Information</CardTitle>
					<CardDescription>Professional details from your organization</CardDescription>
				</CardHeader>
				<CardContent class="space-y-4">
					{#if $userProfile?.jobTitle}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Job Title</h4>
							<p class="text-sm">{$userProfile.jobTitle}</p>
						</div>
					{/if}

					{#if $userProfile?.department}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Department</h4>
							<p class="text-sm">{$userProfile.department}</p>
						</div>
					{/if}

					{#if $userProfile?.companyName}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Company</h4>
							<p class="text-sm">{$userProfile.companyName}</p>
						</div>
					{/if}

					{#if $userProfile?.officeLocation}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Office Location</h4>
							<p class="text-sm">{$userProfile.officeLocation}</p>
						</div>
					{/if}

					{#if !$userProfile?.jobTitle && !$userProfile?.department && !$userProfile?.companyName}
						<p class="text-sm text-gray-500 italic">No work information available</p>
					{/if}
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Contact Information</CardTitle>
					<CardDescription>Your contact details</CardDescription>
				</CardHeader>
				<CardContent class="space-y-4">
					{#if $userProfile?.mobilePhone}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Mobile Phone</h4>
							<p class="text-sm">{$userProfile.mobilePhone}</p>
						</div>
					{/if}

					{#if $userProfile?.businessPhones && $userProfile.businessPhones.length > 0}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Business Phone</h4>
							<p class="text-sm">{$userProfile.businessPhones[0]}</p>
						</div>
					{/if}

					{#if $userProfile?.preferredLanguage}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Preferred Language</h4>
							<p class="text-sm">{$userProfile.preferredLanguage}</p>
						</div>
					{/if}

					{#if !$userProfile?.mobilePhone && (!$userProfile?.businessPhones || $userProfile.businessPhones.length === 0) && !$userProfile?.preferredLanguage}
						<p class="text-sm text-gray-500 italic">No contact information available</p>
					{/if}
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>Account Details</CardTitle>
					<CardDescription>Technical account information</CardDescription>
				</CardHeader>
				<CardContent class="space-y-4">
					{#if $currentUser?.homeAccountId}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Account ID</h4>
							<p class="font-mono text-xs text-gray-600">{$currentUser.homeAccountId}</p>
						</div>
					{/if}

					{#if $currentUser?.tenantId}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Tenant ID</h4>
							<p class="font-mono text-xs text-gray-600">{$currentUser.tenantId}</p>
						</div>
					{/if}

					{#if $currentUser?.environment}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Environment</h4>
							<p class="text-sm">{$currentUser.environment}</p>
						</div>
					{/if}

					{#if $currentUser?.tenantProfiles}
						<div>
							<h4 class="text-sm font-medium text-gray-500">Tenant Profiles</h4>
							<p class="text-sm">{Object.keys($currentUser.tenantProfiles).length} profile(s)</p>
						</div>
					{/if}
				</CardContent>
			</Card>
		</div>
	</div>
{/if}
