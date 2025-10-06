import { json } from '@sveltejs/kit';
import { withAuth } from '$lib/server/auth-middleware';

export const GET = withAuth(async ({ user }) => {
  return json({
    userProfile: {
      id: user.id,
      displayName: user.displayName,
      givenName: user.givenName,
      surname: user.surname,
      email: user.mail || user.userPrincipalName,
      jobTitle: user.jobTitle,
      department: user.department,
      companyName: user.companyName,
      officeLocation: user.officeLocation,
      mobilePhone: user.mobilePhone,
      businessPhones: user.businessPhones,
      preferredLanguage: user.preferredLanguage
    },
    metadata: {
      lastAccessed: new Date().toISOString(),
      profileComplete: !!(user.displayName && user.mail),
      hasWorkInfo: !!(user.jobTitle || user.department)
    }
  });
});

export const PUT = withAuth(async ({ request, user }) => {
  try {
    const updates = await request.json();

    return json({
      message: 'Profile update processed',
      userId: user.id,
      requestedUpdates: updates,
      processedAt: new Date().toISOString(),
      note: 'In a real application, these changes would be persisted to your user database'
    });
  } catch (error) {
    return json(
      {
        error: 'Invalid request data',
        message: 'Request body must contain valid JSON'
      },
      { status: 400 }
    );
  }
});