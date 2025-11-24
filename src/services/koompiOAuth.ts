export interface KoompiUser {
  userId: string;
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  profile?: string;
  email?: string;
  phone?: string;
  telegramId?: string;
  walletAddress?: string;
  scopes?: string[];
}

export interface AuthState {
  user: KoompiUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// OAuth configuration
export const KOOMPI_OAUTH_CONFIG = {
  clientId: import.meta.env.VITE_KOOMPI_CLIENT_ID || '',
  redirectUri: import.meta.env.VITE_KOOMPI_REDIRECT_URI || `${window.location.origin}/auth/callback`,
  scope: 'email phone telegramId walletAddress',
  responseType: 'code',
  oauthUrl: 'https://oauth.koompi.org/authorize',
  apiUrl: 'https://oauth.koompi.org/api'
};

// Generate OAuth authorization URL
export const getKoompiAuthUrl = () => {
  const params = new URLSearchParams({
    client_id: KOOMPI_OAUTH_CONFIG.clientId,
    redirect_uri: KOOMPI_OAUTH_CONFIG.redirectUri,
    scope: KOOMPI_OAUTH_CONFIG.scope,
    response_type: KOOMPI_OAUTH_CONFIG.responseType,
  });

  return `${KOOMPI_OAUTH_CONFIG.oauthUrl}?${params.toString()}`;
};

// Handle OAuth callback
export const handleOAuthCallback = async (code: string) => {
  try {
    // Check if we're in development mode and have a mock handler
    if (import.meta.env.DEV) {
      const { handleMockOAuthCallback } = await import('./mockOAuthHandler');
      return await handleMockOAuthCallback(code);
    }

    // In production, this would be handled by your backend
    const backendUrl = import.meta.env.VITE_OAUTH_BACKEND_URL || '/api';
    const response = await fetch(`${backendUrl}/oauth/callback`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code }),
    });

    if (!response.ok) {
      throw new Error('Authentication failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('OAuth callback error:', error);
    throw error;
  }
};

// Store auth token
export const storeAuthToken = (token: string) => {
  localStorage.setItem('onedegree_auth_token', token);
};

// Get stored auth token
export const getAuthToken = () => {
  return localStorage.getItem('onedegree_auth_token');
};

// Remove auth token
export const removeAuthToken = () => {
  localStorage.removeItem('onedegree_auth_token');
};

// Store user data
export const storeUser = (user: KoompiUser) => {
  localStorage.setItem('onedegree_user', JSON.stringify(user));
};

// Get stored user data
export const getStoredUser = (): KoompiUser | null => {
  const userStr = localStorage.getItem('onedegree_user');
  return userStr ? JSON.parse(userStr) : null;
};

// Remove stored user data
export const removeStoredUser = () => {
  localStorage.removeItem('onedegree_user');
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};

// Logout user
export const logout = () => {
  removeAuthToken();
  removeStoredUser();
};