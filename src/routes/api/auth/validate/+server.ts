import { json } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';
import { validateMSALToken, validateTokenWithMSGraph, extractTokenFromHeader } from '$lib/server/token-validation';
import { PUBLIC_MSAL_CLIENT_ID } from '$env/static/public';

export const POST = async ({ request }: RequestEvent) => {
  try {
    const authHeader = request.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader || undefined);

    if (!token) {
      return json(
        {
          valid: false,
          error: 'Authorization header missing or invalid format. Expected: Bearer <token>'
        },
        { status: 401 }
      );
    }

    // First validate with Microsoft Graph (most reliable)
    const graphValidation = await validateTokenWithMSGraph(token);

    if (graphValidation.valid) {
      return json({
        valid: true,
        message: 'Token is valid',
        userInfo: graphValidation.decoded,
        validatedBy: 'microsoft-graph'
      });
    }

    // Fallback to JWT validation if Graph fails
    const jwtValidation = await validateMSALToken(token, PUBLIC_MSAL_CLIENT_ID);

    if (jwtValidation.valid) {
      return json({
        valid: true,
        message: 'Token is valid',
        claims: jwtValidation.decoded,
        validatedBy: 'jwt-verification'
      });
    }

    // Both validations failed
    return json(
      {
        valid: false,
        error: `Token validation failed. Graph error: ${graphValidation.error}. JWT error: ${jwtValidation.error}`,
        details: {
          graphError: graphValidation.error,
          jwtError: jwtValidation.error
        }
      },
      { status: 401 }
    );

  } catch (error) {
    console.error('Token validation error:', error);
    return json(
      {
        valid: false,
        error: 'Internal server error during token validation',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
};

export const GET = async ({ request }: RequestEvent) => {
  try {
    const authHeader = request.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader || undefined);

    if (!token) {
      return json(
        {
          authenticated: false,
          error: 'No authorization token provided'
        },
        { status: 401 }
      );
    }

    // Quick validation using Microsoft Graph
    const validation = await validateTokenWithMSGraph(token);

    if (validation.valid) {
      return json({
        authenticated: true,
        user: validation.decoded
      });
    }

    return json(
      {
        authenticated: false,
        error: validation.error
      },
      { status: 401 }
    );

  } catch (error) {
    console.error('Authentication check error:', error);
    return json(
      {
        authenticated: false,
        error: 'Authentication check failed'
      },
      { status: 500 }
    );
  }
};
