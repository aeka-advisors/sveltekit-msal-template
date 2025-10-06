import { authService } from './auth-service';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  status?: number;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl;
  }

  private async getAccessToken(): Promise<string | null> {
    try {
      // First try to get token silently
      const tokenResponse = await authService.acquireTokenSilent(['User.Read']);
      if (tokenResponse?.accessToken) {
        return tokenResponse.accessToken;
      }

      // If silent acquisition fails, try popup
      const popupResponse = await authService.acquireTokenPopup(['User.Read']);
      return popupResponse?.accessToken || null;
    } catch (error) {
      console.error('Failed to acquire access token:', error);
      return null;
    }
  }

  private async makeRequest<T>(
    url: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const token = await this.getAccessToken();

      if (!token) {
        return {
          success: false,
          error: 'Unable to acquire access token. Please sign in again.',
          status: 401
        };
      }

      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers
      };

      const response = await fetch(`${this.baseUrl}${url}`, {
        ...options,
        headers
      });

      const data = await response.json();

      if (response.ok) {
        return {
          success: true,
          data,
          status: response.status
        };
      } else {
        return {
          success: false,
          error: data.error || data.message || 'Request failed',
          status: response.status,
          data
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Network error',
        status: 0
      };
    }
  }

  async get<T>(url: string): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, { method: 'GET' });
  }

  async post<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined
    });
  }

  async put<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined
    });
  }

  async delete<T>(url: string): Promise<ApiResponse<T>> {
    return this.makeRequest<T>(url, { method: 'DELETE' });
  }

  // Specific API methods
  async validateToken(): Promise<ApiResponse> {
    return this.post('/auth/validate');
  }

  async getProtectedData(): Promise<ApiResponse> {
    return this.get('/protected/data');
  }

  async getUserProfile(): Promise<ApiResponse> {
    return this.get('/protected/user');
  }

  async updateUserProfile(updates: any): Promise<ApiResponse> {
    return this.put('/protected/user', updates);
  }

  async checkAuth(): Promise<ApiResponse> {
    return this.get('/auth/validate');
  }
}

export const apiClient = new ApiClient();

// Direct token extraction utility for manual API calls
export async function getAuthHeaders(): Promise<HeadersInit> {
  try {
    const tokenResponse = await authService.acquireTokenSilent(['User.Read']);
    const token = tokenResponse?.accessToken;

    if (!token) {
      throw new Error('No access token available');
    }

    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  } catch (error) {
    console.error('Failed to get auth headers:', error);
    throw new Error('Authentication required');
  }
}