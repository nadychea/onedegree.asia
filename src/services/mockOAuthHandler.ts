// Mock OAuth Handler for Development
// In production, this should be replaced with a real backend server
// Following KOOMPI OAuth API spec from https://dash.koompi.org/llms.txt

import { KoompiUser } from "./koompiOAuth";

const MOCK_USERS: Record<string, KoompiUser> = {
  demo_code: {
    userId: "507f1f77bcf86cd799439011",
    name: "Demo User",
    firstName: "Demo",
    lastName: "User",
    username: "demouser",
    profile: "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
    email: "demo@koompi.org",
    telegramId: 123456789,
    walletAddress: "0x1234567890abcdef1234567890abcdef12345678",
    createdAt: "2024-01-15T10:30:00Z",
    scopes: ["profile.basic", "profile.contact", "wallet.read"],
  },
};

export const handleMockOAuthCallback = async (
  code: string
): Promise<{ user: KoompiUser; token: string }> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Check if we have a mock user for this code
  const user = MOCK_USERS[code];

  if (!user) {
    throw new Error("Invalid authorization code");
  }

  // Generate a mock access token (simulating KOOMPI OAuth response)
  // In production, this comes from the token exchange endpoint
  const token = `mock_access_token_${btoa(
    JSON.stringify({
      sub: user.userId,
      name: user.name,
      scope: user.scopes?.join(" "),
      exp: Math.floor(Date.now() / 1000) + 3600, // 1 hour (per llms.txt spec)
      iat: Math.floor(Date.now() / 1000),
    })
  )}`;

  return { user, token };
};

// For development testing - expose the mock codes
export const MOCK_AUTH_CODES = Object.keys(MOCK_USERS);
