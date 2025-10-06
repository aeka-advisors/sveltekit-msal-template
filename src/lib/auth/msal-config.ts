import type { Configuration, PopupRequest } from '@azure/msal-browser';
import {
  PUBLIC_MSAL_CLIENT_ID,
  PUBLIC_MSAL_AUTHORITY,
  PUBLIC_MSAL_REDIRECT_URI,
  PUBLIC_MSAL_POST_LOGOUT_REDIRECT_URI,
  PUBLIC_GRAPH_ME_ENDPOINT
} from '$env/static/public';

export const msalConfig: Configuration = {
  auth: {
    clientId: PUBLIC_MSAL_CLIENT_ID,
    authority: PUBLIC_MSAL_AUTHORITY,
    redirectUri: PUBLIC_MSAL_REDIRECT_URI,
    postLogoutRedirectUri: PUBLIC_MSAL_POST_LOGOUT_REDIRECT_URI
  },
  cache: {
    cacheLocation: 'localStorage',
    storeAuthStateInCookie: false
  }
};

export const loginRequest: PopupRequest = {
  scopes: ['User.Read']
};

export const graphConfig = {
  graphMeEndpoint: PUBLIC_GRAPH_ME_ENDPOINT
};