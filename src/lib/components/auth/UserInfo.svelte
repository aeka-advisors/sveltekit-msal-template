<script lang="ts">
	import { isAuthenticated, currentUser, userProfile } from '$lib/auth/auth-store';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
</script>

{#if $isAuthenticated && $currentUser}
	<Card class="w-full max-w-md">
		<CardHeader>
			<CardTitle>User Information</CardTitle>
		</CardHeader>
		<CardContent class="space-y-4">
			<div>
				<h3 class="text-sm font-medium text-gray-500">Name</h3>
				<p class="text-lg font-semibold">
					{$userProfile?.displayName || $currentUser.name || 'N/A'}
				</p>
			</div>

			<div>
				<h3 class="text-sm font-medium text-gray-500">Email</h3>
				<p class="text-sm">
					{$userProfile?.mail || $userProfile?.userPrincipalName || $currentUser.username || 'N/A'}
				</p>
			</div>

			{#if $userProfile?.jobTitle}
				<div>
					<h3 class="text-sm font-medium text-gray-500">Job Title</h3>
					<p class="text-sm">{$userProfile.jobTitle}</p>
				</div>
			{/if}

			{#if $userProfile?.department}
				<div>
					<h3 class="text-sm font-medium text-gray-500">Department</h3>
					<p class="text-sm">{$userProfile.department}</p>
				</div>
			{/if}

			<div>
				<h3 class="text-sm font-medium text-gray-500">Account Type</h3>
				<Badge variant="secondary">
					{$currentUser.tenantId ? 'Organizational' : 'Personal'}
				</Badge>
			</div>

			{#if $currentUser.tenantId}
				<div>
					<h3 class="text-sm font-medium text-gray-500">Tenant ID</h3>
					<p class="font-mono text-xs text-gray-600">{$currentUser.tenantId}</p>
				</div>
			{/if}
		</CardContent>
	</Card>
{/if}
