import { json } from '@sveltejs/kit';
import { withAuth } from '$lib/server/auth-middleware';

export const GET = withAuth(async ({ user }) => {
  return json({
    message: 'Access granted to protected resource',
    user: {
      id: user.id,
      displayName: user.displayName,
      email: user.mail || user.userPrincipalName,
      jobTitle: user.jobTitle,
      department: user.department
    },
    timestamp: new Date().toISOString(),
    protectedData: {
      secretValue: 'This is confidential information only available to authenticated users',
      userSpecificData: `Hello ${user.displayName || user.id}, this is your personal data.`
    }
  });
});

export const POST = withAuth(async ({ request, user }) => {
  try {
    const body = await request.json();

    return json({
      message: 'Data processed successfully',
      processedBy: user.displayName || user.id,
      receivedData: body,
      processedAt: new Date().toISOString(),
      result: {
        status: 'success',
        userHasAccess: true,
        dataValidated: true
      }
    });
  } catch (error) {
    return json(
      {
        error: 'Invalid JSON data',
        message: 'Request body must contain valid JSON'
      },
      { status: 400 }
    );
  }
});