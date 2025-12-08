import crypto from "crypto";
import axios from "axios";
import { config } from "../config";

export class BarayService {
  private static getKeyAndIV() {
    const key = Buffer.from(config.baray.secretKey, "base64");
    const iv = Buffer.from(config.baray.iv, "base64");
    return { key, iv };
  }

  static encryptPayload(payload: any): string {
    const { key, iv } = this.getKeyAndIV();
    const plaintext = JSON.stringify(payload);

    const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
    let encrypted = cipher.update(plaintext, "utf8");
    encrypted = Buffer.concat([encrypted, cipher.final()]);

    return encrypted.toString("base64");
  }

  static decryptOrderId(encryptedOrderId: string): string {
    const { key, iv } = this.getKeyAndIV();
    const encryptedData = Buffer.from(encryptedOrderId, "base64");

    const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
    let decrypted = decipher.update(encryptedData);
    decrypted = Buffer.concat([decrypted, decipher.final()]);

    return decrypted.toString("utf8");
  }

  static async createPaymentIntent(payload: any) {
    const encryptedData = this.encryptPayload(payload);

    try {
      const response = await axios.post(
        `${config.baray.apiUrl}/pay`,
        {
          data: encryptedData,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-api-key": config.baray.apiKey,
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("Baray API Error:", error.response?.data || error.message);
      throw new Error("Failed to create payment intent");
    }
  }
}
