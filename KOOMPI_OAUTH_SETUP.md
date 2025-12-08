# KOOMPI OAuth Integration Setup

This guide will help you set up KOOMPI OAuth authentication for OneDegree Asia.

> **Reference**: Official API documentation available at [https://dash.koompi.org/llms.txt](https://dash.koompi.org/llms.txt)

## Prerequisites

1. **KOOMPI OAuth Credentials**: Create a project and obtain credentials from [https://dash.koompi.org](https://dash.koompi.org)
   - Sign in with your KOOMPI account
   - Click "New Project" to create an OAuth application
   - Configure your redirect URIs (must match exactly)
   - Enable your preferred authentication providers
   - Copy your `client_id` and `client_secret`
2. **Node.js 18+** (for production backend)

## API Endpoints

| Endpoint       | URL                                              |
| -------------- | ------------------------------------------------ |
| Base URL       | `https://oauth.koompi.org`                       |
| Authorization  | `GET https://oauth.koompi.org/v1/oauth`          |
| Token Exchange | `POST https://oauth.koompi.org/v1/oauth/token`   |
| User Info      | `GET https://oauth.koompi.org/v1/oauth/userinfo` |

## OAuth Scopes

| Scope             | Description              | Fields Returned                                        |
| ----------------- | ------------------------ | ------------------------------------------------------ |
| `profile.basic`   | Basic identity (default) | `_id`, `fullname`, `username`, `profile`, `created_at` |
| `profile.contact` | Contact information      | `email`, `phone`, `telegram_id`                        |
| `wallet.read`     | Public wallet details    | `wallet_address`                                       |

Request multiple scopes by joining with spaces: `profile.basic profile.contact wallet.read`

## Quick Setup for Development

### 1. Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` with your KOOMPI OAuth credentials:

```env
# Get these from https://dash.koompi.org/
VITE_KOOMPI_CLIENT_ID=your_actual_client_id_here
VITE_KOOMPI_CLIENT_SECRET=your_client_secret_here  # Server-side only!
VITE_KOOMPI_REDIRECT_URI=http://localhost:5173/auth/callback

# Backend OAuth Handler (for production)
VITE_OAUTH_BACKEND_URL=http://localhost:3000/api

# Development settings
VITE_DEV_MODE=true
```

### 2. Development Testing

For development, we've included a mock OAuth handler. To test:

1. Start the development server:

   ```bash
   npm run dev
   ```

2. Visit `http://localhost:5173/auth/callback?code=demo_code` to simulate a successful OAuth callback.

3. The mock handler will create a demo user with the following credentials:
   - Name: Demo User
   - Username: demouser
   - Email: demo@koompi.org
   - Telegram ID: 123456789

## Production Setup

### 1. Backend Server Setup

Create a backend server to handle OAuth callbacks. **Never expose `client_secret` in client-side code!**

#### Token Exchange Endpoint (POST /v1/oauth/token):

```javascript
// POST /api/oauth/callback
app.post("/api/oauth/callback", async (req, res) => {
  const { code, redirect_uri } = req.body;

  try {
    // Exchange code for access token (per llms.txt spec)
    const tokenResponse = await fetch(
      "https://oauth.koompi.org/v1/oauth/token",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          grant_type: "authorization_code",
          code,
          client_id: process.env.KOOMPI_CLIENT_ID,
          client_secret: process.env.KOOMPI_CLIENT_SECRET,
          redirect_uri,
        }),
      }
    );

    const { access_token, token_type, expires_in, scope } =
      await tokenResponse.json();

    // Get user info
    const userResponse = await fetch(
      "https://oauth.koompi.org/v1/oauth/userinfo",
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
          Accept: "application/json",
        },
      }
    );

    const { user } = await userResponse.json();

    // Transform and return user data
    res.json({
      user: {
        userId: user._id,
        name: user.fullname,
        username: user.username,
        email: user.email,
        profile: user.profile,
        telegramId: user.telegram_id,
        walletAddress: user.wallet_address,
        createdAt: user.created_at,
      },
      token: access_token,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

### 2. Complete OAuth Flow

1. **User clicks "Continue with KOOMPI"**
2. **Redirect to KOOMPI OAuth**:
   ```
   https://oauth.koompi.org/v1/oauth?client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_CALLBACK_URL&scope=profile.basic%20profile.contact&state=random_state
   ```
3. **User authenticates** (via Email, Google, Apple, or Telegram)
4. **KOOMPI redirects back** with `?code=...&state=...`
5. **Validate state parameter** to prevent CSRF attacks
6. **Backend exchanges code for access_token** (POST /v1/oauth/token)
7. **Backend fetches user profile** (GET /v1/oauth/userinfo)
8. **Frontend stores token and user data**

### 3. Security Best Practices

- **Never expose `client_secret` in client-side code**
- Always validate the `state` parameter to prevent CSRF attacks
- Store tokens securely on the server
- Use HTTPS for all redirect URIs in production
- Rotate `client_secret` if it's ever exposed
- Implement proper session management
- Set appropriate cookie security flags

### 4. Authentication Providers

The following authentication methods can be enabled per project:

- Email & Password
- Google OAuth
- Apple Sign In
- Telegram Login
- Implement proper session management
- Set appropriate cookie security flags
- Validate and sanitize all user inputs
- Use environment variables for sensitive data

### 4. User Data Access

The KOOMPI OAuth provides access to (based on requested scopes):

- **profile.basic** (default): `_id`, `fullname`, `username`, `profile`, `created_at`
- **profile.contact**: `email`, `phone`, `telegram_id`
- **wallet.read**: `wallet_address`

## JavaScript SDK (Optional)

Install the official SDK:

```bash
npm install @koompi/oauth
```

Usage:

```typescript
import { KoompiOAuth } from "@koompi/oauth";

const oauth = new KoompiOAuth({
  clientId: "YOUR_CLIENT_ID",
  clientSecret: "YOUR_CLIENT_SECRET", // Server-side only
  redirectUri: "https://yourapp.com/callback",
});

// Generate authorization URL
const authUrl = oauth.getAuthorizationUrl({
  scope: ["profile.basic", "profile.contact"],
  state: "random_state",
});

// Exchange code for token (server-side only)
const tokens = await oauth.exchangeCode(code);

// Fetch user info
const user = await oauth.getUserInfo(tokens.access_token);
```

## Frontend Components

### `KoompiLogin` Component

```tsx
import { KoompiLogin } from "../components/KoompiLogin";

<KoompiLogin
  onSuccess={() => console.log("Login initiated")}
  className="additional-classes"
/>;
```

### `UserProfile` Component

```tsx
import { UserProfile } from "../components/UserProfile";

<UserProfile className="profile-styles" />;
```

### `useAuth` Hook

```tsx
import { useAuth } from "../contexts/AuthContext";

const { isAuthenticated, user, login, logoutUser, isLoading, error } =
  useAuth();
```

## Troubleshooting

### Common Issues

1. **"Invalid client_id"**: Check your KOOMPI OAuth credentials
2. **"Redirect URI mismatch"**: Ensure your redirect URI matches exactly what's configured in KOOMPI
3. **"CORS errors"**: Configure CORS properly on your backend
4. **"Token expired"**: Implement token refresh logic

### Debug Mode

Enable debug logging by setting:

```env
VITE_DEV_MODE=true
```

### Browser Console

Check browser console for detailed OAuth flow information and any error messages.

## Support

For KOOMPI OAuth specific issues:

- Dashboard: [https://dash.koompi.org](https://dash.koompi.org)
- Documentation: [https://dash.koompi.org/docs](https://dash.koompi.org/docs)
- API Reference: [https://dash.koompi.org/llms.txt](https://dash.koompi.org/llms.txt)
- npm Package: [@koompi/oauth](https://www.npmjs.com/package/@koompi/oauth)

For OneDegree Asia specific issues:

- Check the implementation in `src/services/koompiOAuth.ts`
- Review the authentication flow in `src/contexts/AuthContext.tsx`
- Test with the mock handler in `src/services/mockOAuthHandler.ts`
