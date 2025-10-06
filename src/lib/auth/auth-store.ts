import { writable, derived } from 'svelte/store';
import type { AccountInfo } from '@azure/msal-browser';
import { authService } from './auth-service';

export const isAuthenticated = writable<boolean>(false);
export const currentUser = writable<AccountInfo | null>(null);
export const userProfile = writable<any>(null);
export const isLoading = writable<boolean>(true);

export const userDisplayName = derived(
  [currentUser, userProfile],
  ([$currentUser, $userProfile]) => {
    if ($userProfile?.displayName) {
      return $userProfile.displayName;
    }
    if ($currentUser?.name) {
      return $currentUser.name;
    }
    if ($currentUser?.username) {
      return $currentUser.username;
    }
    return 'User';
  }
);

export const authActions = {
  async initialize() {
    isLoading.set(true);
    try {
      await authService.initialize();
      await authService.handleRedirectResponse();

      const accounts = authService.getAllAccounts();
      if (accounts.length > 0) {
        authService.setActiveAccount(accounts[0]);
        currentUser.set(accounts[0]);
        isAuthenticated.set(true);

        const profile = await authService.getUserProfile();
        userProfile.set(profile);
      }
    } catch (error) {
      console.error('Auth initialization failed:', error);
    } finally {
      isLoading.set(false);
    }
  },

  async loginPopup() {
    try {
      isLoading.set(true);
      const result = await authService.loginPopup();
      if (result && result.account) {
        authService.setActiveAccount(result.account);
        currentUser.set(result.account);
        isAuthenticated.set(true);

        const profile = await authService.getUserProfile();
        userProfile.set(profile);
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      isLoading.set(false);
    }
  },

  async loginRedirect() {
    try {
      isLoading.set(true);
      await authService.loginRedirect();
    } catch (error) {
      console.error('Login redirect failed:', error);
      isLoading.set(false);
    }
  },

  async logout() {
    try {
      isLoading.set(true);
      await authService.logoutPopup();
      currentUser.set(null);
      userProfile.set(null);
      isAuthenticated.set(false);
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      isLoading.set(false);
    }
  },

  async logoutRedirect() {
    try {
      isLoading.set(true);
      await authService.logoutRedirect();
    } catch (error) {
      console.error('Logout redirect failed:', error);
      isLoading.set(false);
    }
  }
};