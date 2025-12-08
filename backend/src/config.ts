import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/onedegree",
  jwtSecret: process.env.JWT_SECRET || "your-secret-key",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:5173",

  koompi: {
    clientId: process.env.KOOMPI_CLIENT_ID || "",
    clientSecret: process.env.KOOMPI_CLIENT_SECRET || "",
    redirectUri:
      process.env.KOOMPI_REDIRECT_URI || "http://localhost:5173/auth/callback",
    authUrl: "https://oauth.koompi.org/v1/oauth",
    tokenUrl: "https://oauth.koompi.org/v1/oauth/token",
    userInfoUrl: "https://oauth.koompi.org/v1/oauth/userinfo",
  },

  baray: {
    apiKey: process.env.BARAY_API_KEY || "",
    secretKey: process.env.BARAY_SECRET_KEY || "", // sk
    iv: process.env.BARAY_IV || "", // iv
    apiUrl: "https://api.baray.io",
    payUrl: "https://pay.baray.io",
  },
};
