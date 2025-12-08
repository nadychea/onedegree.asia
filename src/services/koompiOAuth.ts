export interface KoompiUser {
  userId: string;
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  profile?: string;
  email?: string;
  phone?: string;
  telegramId?: number;
  walletAddress?: string;
  createdAt?: string;
  scopes?: string[];
}

export interface AuthState {
  user: KoompiUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// OAuth configuration based on https://dash.koompi.org/llms.txt
export const KOOMPI_OAUTH_CONFIG = {
  clientId: import.meta.env.VITE_KOOMPI_CLIENT_ID || "",
  redirectUri:
    import.meta.env.VITE_KOOMPI_REDIRECT_URI ||
    `${window.location.origin}/auth/callback`,
  // Scopes: profile.basic (default), profile.contact (email, phone, telegram_id), wallet.read (wallet_address)
  scope: "profile.basic profile.contact wallet.read",
  baseUrl: "https://oauth.koompi.org",
  authorizationEndpoint: "https://oauth.koompi.org/v1/oauth",
  tokenEndpoint: "https://oauth.koompi.org/v1/oauth/token",
  userInfoEndpoint: "https://oauth.koompi.org/v1/oauth/userinfo",
};

// Generate a random state parameter for CSRF protection
export const generateState = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join(
    ""
  );
};

// Store OAuth state for validation
export const storeOAuthState = (state: string) => {
  sessionStorage.setItem("koompi_oauth_state", state);
};

// Get stored OAuth state
export const getStoredOAuthState = (): string | null => {
  return sessionStorage.getItem("koompi_oauth_state");
};

// Clear OAuth state
export const clearOAuthState = () => {
  sessionStorage.removeItem("koompi_oauth_state");
};

// Generate OAuth authorization URL (per llms.txt spec)
export const getKoompiAuthUrl = (): string => {
  const state = generateState();
  storeOAuthState(state);

  const params = new URLSearchParams({
    client_id: KOOMPI_OAUTH_CONFIG.clientId,
    redirect_uri: KOOMPI_OAUTH_CONFIG.redirectUri,
    scope: KOOMPI_OAUTH_CONFIG.scope,
    state: state,
  });

  return `${KOOMPI_OAUTH_CONFIG.authorizationEndpoint}?${params.toString()}`;
};

// Handle OAuth callback with state validation (per llms.txt spec)
export const handleOAuthCallback = async (
  code: string,
  state?: string
): Promise<{ user: KoompiUser; token: string }> => {
  // Validate state parameter to prevent CSRF attacks
  const storedState = getStoredOAuthState();
  if (state && storedState && state !== storedState) {
    clearOAuthState();
    throw new Error("Invalid state parameter. Possible CSRF attack.");
  }
  clearOAuthState();

  try {
    // Check if we're in development mode and have a mock handler
    if (import.meta.env.DEV && import.meta.env.VITE_DEV_MODE === "true") {
      const { handleMockOAuthCallback } = await import("./mockOAuthHandler");
      return await handleMockOAuthCallback(code);
    }

    // In production, exchange code for token via backend
    // IMPORTANT: The token exchange should happen server-side to protect client_secret
    const backendUrl =
      import.meta.env.VITE_API_URL || "http://localhost:3000/api";
    const response = await fetch(`${backendUrl}/auth/callback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code,
        redirect_uri: KOOMPI_OAUTH_CONFIG.redirectUri,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || "Authentication failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("OAuth callback error:", error);
    throw error;
  }
};

// Store auth token
export const storeAuthToken = (token: string) => {
  localStorage.setItem("onedegree_auth_token", token);
};

// Get stored auth token
export const getAuthToken = () => {
  return localStorage.getItem("onedegree_auth_token");
};

// Remove auth token
export const removeAuthToken = () => {
  localStorage.removeItem("onedegree_auth_token");
};

// Store user data
export const storeUser = (user: KoompiUser) => {
  localStorage.setItem("onedegree_user", JSON.stringify(user));
};

// Get stored user data
export const getStoredUser = (): KoompiUser | null => {
  const userStr = localStorage.getItem("onedegree_user");
  return userStr ? JSON.parse(userStr) : null;
};

// Remove stored user data
export const removeStoredUser = () => {
  localStorage.removeItem("onedegree_user");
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
