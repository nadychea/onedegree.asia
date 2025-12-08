import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import {
  KoompiUser,
  AuthState,
  getStoredUser,
  getAuthToken,
  logout,
  handleOAuthCallback,
  getKoompiAuthUrl,
  clearOAuthState
} from '../services/koompiOAuth';

interface AuthContextType extends AuthState {
  login: () => void;
  handleAuthCallback: (code: string, state?: string) => Promise<void>;
  logoutUser: () => void;
  clearError: () => void;
}

type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; user: KoompiUser; token: string }
  | { type: 'AUTH_FAILURE'; error: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' }
  | { type: 'RESTORE_SESSION'; user: KoompiUser | null; token: string | null };

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'AUTH_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'AUTH_SUCCESS':
      return {
        ...state,
        user: action.user,
        token: action.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case 'AUTH_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.error,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    case 'RESTORE_SESSION':
      return {
        ...state,
        user: action.user,
        token: action.token,
        isAuthenticated: !!action.user && !!action.token,
        isLoading: false,
        error: null,
      };
    default:
      return state;
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state on app load
  useEffect(() => {
    const storedUser = getStoredUser();
    const storedToken = getAuthToken();

    dispatch({
      type: 'RESTORE_SESSION',
      user: storedUser,
      token: storedToken,
    });

    // Check for OAuth callback in URL
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');
    const error = urlParams.get('error');

    if (code) {
      handleAuthCallback(code, state || undefined);
      // Clean up URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (error) {
      clearOAuthState();
      dispatch({
        type: 'AUTH_FAILURE',
        error: `Authentication failed: ${error}`,
      });
    }
  }, []);

  const login = () => {
    window.location.href = getKoompiAuthUrl();
  };

  const handleAuthCallback = async (code: string, state?: string) => {
    dispatch({ type: 'AUTH_START' });

    try {
      const { user, token } = await handleOAuthCallback(code, state);

      import('../services/koompiOAuth').then(({ storeAuthToken, storeUser }) => {
        storeAuthToken(token);
        storeUser(user);
      });

      dispatch({
        type: 'AUTH_SUCCESS',
        user,
        token,
      });
    } catch (error) {
      dispatch({
        type: 'AUTH_FAILURE',
        error: error instanceof Error ? error.message : 'Authentication failed',
      });
    }
  };

  const logoutUser = () => {
    logout();
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: AuthContextType = {
    ...state,
    login,
    handleAuthCallback,
    logoutUser,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};