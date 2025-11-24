// Mock OAuth Handler for Development
// In production, this should be replaced with a real backend server

import { KoompiUser } from './koompiOAuth';

const MOCK_USERS: Record<string, KoompiUser> = {
  'demo_code': {
    userId: 'koompi_123456',
    name: 'Demo User',
    firstName: 'Demo',
    lastName: 'User',
    username: 'demouser',
    profile: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
    email: 'demo@koompi.org',
    phone: '+85512345678',
    telegramId: 'demotelegram',
    walletAddress: '0x1234567890abcdef1234567890abcdef12345678',
    scopes: ['email', 'phone', 'telegramId', 'walletAddress']
  }
};

export const handleMockOAuthCallback = async (code: string): Promise<{ user: KoompiUser; token: string }> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Check if we have a mock user for this code
  const user = MOCK_USERS[code];

  if (!user) {
    throw new Error('Invalid authorization code');
  }

  // Generate a mock JWT token (in production, this should come from your backend)
  const token = btoa(JSON.stringify({
    sub: user.userId,
    name: user.name,
    exp: Date.now() + (24 * 60 * 60 * 1000), // 24 hours
    iat: Date.now()
  }));

  return { user, token };
};

// For development testing - expose the mock codes
export const MOCK_AUTH_CODES = Object.keys(MOCK_USERS);