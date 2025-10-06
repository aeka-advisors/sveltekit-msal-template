import { json } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';
import { validateTokenWithMSGraph, extractTokenFromHeader } from '$lib/server/token-validation';

export interface AuthenticatedRequestEvent extends RequestEvent {
  user?: any;
  token?: string;
}

export async function requireAuth(event: RequestEvent): Promise<{ user: any; token: string } | Response> {
  const authHeader = event.request.headers.get('authorization');
  const token = extractTokenFromHeader(authHeader || undefined);

  if (!token) {
    return json(
      {
        error: 'Authentication required',
        message: 'Authorization header missing or invalid format. Expected: Bearer <token>'
      },
      { status: 401 }
    );
  }

  const validation = await validateTokenWithMSGraph(token);

  if (!validation.valid) {
    return json(
      {
        error: 'Invalid token',
        message: validation.error
      },
      { status: 401 }
    );
  }

  return {
    user: validation.decoded,
    token: token
  };
}

export function withAuth<T extends Record<string, any>>(
  handler: (event: AuthenticatedRequestEvent) => Promise<Response> | Response
) {
  return async (event: RequestEvent): Promise<Response> => {
    const authResult = await requireAuth(event);

    if (authResult instanceof Response) {
      return authResult;
    }

    const authenticatedEvent: AuthenticatedRequestEvent = {
      ...event,
      user: authResult.user,
      token: authResult.token
    };

    return handler(authenticatedEvent);
  };
}