import jwt from 'jsonwebtoken';
// @ts-ignore - jwks-client doesn't have official types
import jwksClient from 'jwks-client';
import { PUBLIC_MSAL_AUTHORITY, PUBLIC_GRAPH_ME_ENDPOINT } from '$env/static/public';

interface TokenValidationResult {
  valid: boolean;
  error?: string;
  decoded?: any;
}

interface MSALTokenClaims {
  aud: string;
  iss: string;
  iat: number;
  exp: number;
  sub: string;
  tid: string;
  oid: string;
  upn?: string;
  email?: string;
  name?: string;
}

const client = jwksClient({
  jwksUri: 'https://login.microsoftonline.com/common/discovery/v2.0/keys'
});

function getTenantFromAuthority(authority: string): string {
  try {
    const url = new URL(authority);
    const pathParts = url.pathname.split('/');
    return pathParts[1] || 'common';
  } catch {
    return 'common';
  }
}

function getKey(header: any, callback: any) {
  client.getSigningKey(header.kid, (err: any, key: any) => {
    if (err) {
      callback(err);
      return;
    }
    const signingKey = key?.getPublicKey();
    callback(null, signingKey);
  });
}

export async function validateMSALToken(token: string, expectedAudience: string): Promise<TokenValidationResult> {
  try {
    if (!token) {
      return { valid: false, error: 'No token provided' };
    }

    if (token.startsWith('Bearer ')) {
      token = token.substring(7);
    }

    return new Promise((resolve) => {
      const tenant = getTenantFromAuthority(PUBLIC_MSAL_AUTHORITY);
      const issuers: [string, string] = [
        'https://login.microsoftonline.com/common/v2.0',
        `https://login.microsoftonline.com/${tenant}/v2.0`
      ];

      jwt.verify(token, getKey, {
        audience: expectedAudience,
        issuer: issuers,
        algorithms: ['RS256']
      }, (err: any, decoded: any) => {
        if (err) {
          resolve({
            valid: false,
            error: `Token validation failed: ${err.message}`
          });
        } else {
          const claims = decoded as MSALTokenClaims;

          if (claims.exp * 1000 < Date.now()) {
            resolve({
              valid: false,
              error: 'Token has expired'
            });
          } else {
            resolve({
              valid: true,
              decoded: claims
            });
          }
        }
      });
    });
  } catch (error) {
    return {
      valid: false,
      error: `Token validation error: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function validateTokenWithMSGraph(accessToken: string): Promise<TokenValidationResult> {
  try {
    const response = await fetch(PUBLIC_GRAPH_ME_ENDPOINT, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const userInfo = await response.json();
      return {
        valid: true,
        decoded: userInfo
      };
    } else {
      const errorText = await response.text();
      return {
        valid: false,
        error: `Microsoft Graph validation failed: ${response.status} - ${errorText}`
      };
    }
  } catch (error) {
    return {
      valid: false,
      error: `Microsoft Graph validation error: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export function extractTokenFromHeader(authHeader: string | undefined): string | null {
  if (!authHeader) {
    return null;
  }

  if (authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  return authHeader;
}