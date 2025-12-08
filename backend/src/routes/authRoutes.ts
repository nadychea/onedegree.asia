import express from "express";
import jwt from "jsonwebtoken";
import { KoompiService } from "../services/koompiService";
import User from "../models/User";
import { config } from "../config";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = express.Router();

router.post("/callback", async (req, res) => {
  const { code, redirect_uri } = req.body;

  try {
    // 1. Exchange code for token
    const tokenData = await KoompiService.exchangeCodeForToken(
      code,
      redirect_uri
    );

    // 2. Get user info
    const koompiUser = await KoompiService.getUserInfo(tokenData.access_token);

    // 3. Find or create user in DB
    let user = await User.findOne({ koompiUserId: koompiUser._id });

    if (!user) {
      user = new User({
        koompiUserId: koompiUser._id,
        username: koompiUser.username,
        name: koompiUser.fullname || koompiUser.username,
        email: koompiUser.email,
        profile: koompiUser.profile,
        telegramId: koompiUser.telegram_id,
        walletAddress: koompiUser.wallet_address,
      });
      await user.save();
    } else {
      // Update user info
      user.username = koompiUser.username;
      user.name = koompiUser.fullname || koompiUser.username;
      user.email = koompiUser.email;
      user.profile = koompiUser.profile;
      user.telegramId = koompiUser.telegram_id;
      user.walletAddress = koompiUser.wallet_address;
      await user.save();
    }

    // 4. Generate JWT
    const token = jwt.sign({ userId: user._id }, config.jwtSecret, {
      expiresIn: "7d",
    });

    res.json({
      user: {
        userId: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        profile: user.profile,
        isEnrolled: user.isEnrolled,
      },
      token,
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/me", authenticate, (req: AuthRequest, res) => {
  res.json(req.user);
});

export default router;
