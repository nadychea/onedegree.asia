# KOOMPI OAuth Integration Setup

This guide will help you set up KOOMPI OAuth authentication for OneDegree Asia.

## Prerequisites

1. **KOOMPI OAuth Credentials**: Get your OAuth app credentials from [https://dash.koompi.org/](https://dash.koompi.org/)
2. **Node.js 18+** (for production backend)
3. **MongoDB** (for production backend)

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
   - Phone: +85512345678
   - Telegram: @demotelegram

## Production Setup

### 1. Backend Server Setup

Create a backend server to handle OAuth callbacks. You can use the [KOOMPI OAuth Node.js Starter](https://github.com/koompi/koompi-oauth-nodejs-starter) as reference.

#### Required Endpoints:

```javascript
// POST /api/oauth/callback
app.post('/api/oauth/callback', async (req, res) => {
  const { code } = req.body;

  try {
    // Exchange code for access token
    const tokenResponse = await exchangeCodeForToken(code);

    // Get user info
    const userInfo = await getUserInfo(tokenResponse.access_token);

    // Create/update user in your database
    const user = await findOrCreateUser(userInfo);

    // Generate JWT token
    const jwtToken = generateJWT(user);

    res.json({ user, token: jwtToken });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

### 2. OAuth Flow

1. **User clicks "Continue with KOOMPI"**
2. **Redirect to KOOMPI OAuth**: `https://oauth.koompi.org/authorize?client_id=YOUR_CLIENT_ID&redirect_uri=YOUR_CALLBACK_URL&scope=email phone telegramId walletAddress&response_type=code`
3. **User authorizes access**
4. **KOOMPI redirects back** to your callback URL with authorization code
5. **Backend exchanges code for access token**
6. **Backend fetches user profile**
7. **Backend creates/updates user and returns JWT**
8. **Frontend stores token and user data**

### 3. Security Considerations

- Always validate the OAuth state parameter
- Use HTTPS in production
- Implement proper session management
- Set appropriate cookie security flags
- Validate and sanitize all user inputs
- Use environment variables for sensitive data

### 4. User Data Access

The KOOMPI OAuth provides access to:

- **Basic Info**: `userId`, `name`, `firstName`, `lastName`, `username`, `profile`
- **Optional (requires scope)**:
  - `email`: User's email address
  - `phone`: User's phone number
  - `telegramId`: User's Telegram ID
  - `walletAddress`: User's cryptocurrency wallet address

## Frontend Components

### `KoompiLogin` Component

```tsx
import { KoompiLogin } from '../components/KoompiLogin';

<KoompiLogin
  onSuccess={() => console.log('Login initiated')}
  className="additional-classes"
/>
```

### `UserProfile` Component

```tsx
import { UserProfile } from '../components/UserProfile';

<UserProfile className="profile-styles" />
```

### `useAuth` Hook

```tsx
import { useAuth } from '../contexts/AuthContext';

const {
  isAuthenticated,
  user,
  login,
  logoutUser,
  isLoading,
  error
} = useAuth();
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
- Visit [https://koompi.org/](https://koompi.org/)
- Check the [KOOMPI OAuth Documentation](https://github.com/koompi/koompi-oauth-nodejs-starter)

For OneDegree Asia specific issues:
- Check the implementation in `src/services/koompiOAuth.ts`
- Review the authentication flow in `src/contexts/AuthContext.tsx`
- Test with the mock handler in `src/services/mockOAuthHandler.ts`