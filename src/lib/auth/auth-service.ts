import { PublicClientApplication, type AccountInfo, type AuthenticationResult } from '@azure/msal-browser';
import { msalConfig, loginRequest, graphConfig } from './msal-config';

class AuthService {
  private msalInstance: PublicClientApplication;

  constructor() {
    this.msalInstance = new PublicClientApplication(msalConfig);
  }

  /**
   * Initialize MSAL instance
   */
  async initialize(): Promise<void> {
    await this.msalInstance.initialize();
  }

  /**
   * Login with popup
   */
  async loginPopup(): Promise<AuthenticationResult | null> {
    try {
      const response = await this.msalInstance.loginPopup(loginRequest);
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      return null;
    }
  }

  /**
   * Login with redirect
   */
  async loginRedirect(): Promise<void> {
    try {
      await this.msalInstance.loginRedirect(loginRequest);
    } catch (error) {
      console.error('Login redirect failed:', error);
    }
  }

  /**
   * Logout with popup
   */
  async logoutPopup(): Promise<void> {
    try {
      await this.msalInstance.logoutPopup();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }

  /**
   * Logout with redirect
   */
  async logoutRedirect(): Promise<void> {
    try {
      await this.msalInstance.logoutRedirect();
    } catch (error) {
      console.error('Logout redirect failed:', error);
    }
  }

  /**
   * Get all accounts
   */
  getAllAccounts(): AccountInfo[] {
    return this.msalInstance.getAllAccounts();
  }

  /**
   * Get active account
   */
  getActiveAccount(): AccountInfo | null {
    return this.msalInstance.getActiveAccount();
  }

  /**
   * Set active account
   */
  setActiveAccount(account: AccountInfo | null): void {
    this.msalInstance.setActiveAccount(account);
  }

  /**
   * Acquire token silently
   */
  async acquireTokenSilent(scopes: string[]): Promise<AuthenticationResult | null> {
    const account = this.getActiveAccount();
    if (!account) {
      return null;
    }

    try {
      const response = await this.msalInstance.acquireTokenSilent({
        scopes,
        account
      });
      return response;
    } catch (error) {
      console.error('Silent token acquisition failed:', error);
      return null;
    }
  }

  /**
   * Acquire token with popup
   */
  async acquireTokenPopup(scopes: string[]): Promise<AuthenticationResult | null> {
    try {
      const response = await this.msalInstance.acquireTokenPopup({
        scopes
      });
      return response;
    } catch (error) {
      console.error('Token acquisition with popup failed:', error);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const accounts = this.getAllAccounts();
    return accounts.length > 0;
  }

  /**
   * Get user profile from Microsoft Graph
   */
  async getUserProfile(): Promise<any> {
    const token = await this.acquireTokenSilent(['User.Read']);
    if (!token) {
      return null;
    }

    try {
      const response = await fetch(graphConfig.graphMeEndpoint, {
        headers: {
          Authorization: `Bearer ${token.accessToken}`
        }
      });

      if (response.ok) {
        return await response.json();
      }
      return null;
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      return null;
    }
  }

  /**
   * Handle redirect response
   */
  async handleRedirectResponse(): Promise<AuthenticationResult | null> {
    try {
      const response = await this.msalInstance.handleRedirectPromise();
      if (response && response.account) {
        this.setActiveAccount(response.account);
      }
      return response;
    } catch (error) {
      console.error('Handle redirect response failed:', error);
      return null;
    }
  }
}

export const authService = new AuthService();