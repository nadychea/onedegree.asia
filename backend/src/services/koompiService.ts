import axios from "axios";
import { config } from "../config";

export class KoompiService {
  static async exchangeCodeForToken(code: string, redirectUri: string) {
    try {
      const response = await axios.post(
        config.koompi.tokenUrl,
        {
          grant_type: "authorization_code",
          code,
          client_id: config.koompi.clientId,
          client_secret: config.koompi.clientSecret,
          redirect_uri: redirectUri,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error(
        "Koompi Token Exchange Error:",
        error.response?.data || error.message
      );
      throw new Error("Failed to exchange authorization code");
    }
  }

  static async getUserInfo(accessToken: string) {
    try {
      const response = await axios.get(config.koompi.userInfoUrl, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
      });

      return response.data.user;
    } catch (error: any) {
      console.error(
        "Koompi User Info Error:",
        error.response?.data || error.message
      );
      throw new Error("Failed to fetch user info");
    }
  }
}
