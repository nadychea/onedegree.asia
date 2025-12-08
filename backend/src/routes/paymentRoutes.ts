import express from "express";
import { v4 as uuidv4 } from "uuid";
import { BarayService } from "../services/barayService";
import Order from "../models/Order";
import User from "../models/User";
import { authenticate, AuthRequest } from "../middleware/auth";
import { config } from "../config";

const router = express.Router();

// Create Payment Intent
router.post("/create-intent", authenticate, async (req: AuthRequest, res) => {
  try {
    const user = req.user!;

    if (user.isEnrolled) {
      return res.status(400).json({ error: "User is already enrolled" });
    }

    const orderId = `ORDER-${uuidv4()}`;
    const amount = "100.00"; // Example price for the cohort

    // Create pending order in DB
    const order = new Order({
      userId: user._id,
      orderId,
      amount,
      currency: "USD",
      status: "pending",
    });
    await order.save();

    // Create Baray Intent
    const payload = {
      amount,
      currency: "USD",
      order_id: orderId,
      tracking: {
        customer_id: user._id.toString(),
        product: "OneDegree Cohort",
      },
      order_details: {
        items: [{ name: "OneDegree Cohort Access", price: 100.0 }],
      },
      custom_success_url: `${config.frontendUrl}/payment/success`,
    };

    const barayResponse = await BarayService.createPaymentIntent(payload);

    // Update order with intent ID
    order.intentId = barayResponse._id;
    await order.save();

    res.json({
      intentId: barayResponse._id,
      paymentUrl: `${config.baray.payUrl}/${barayResponse._id}`,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Baray Webhook
router.post("/webhook", async (req, res) => {
  const { encrypted_order_id, bank } = req.body;

  if (!encrypted_order_id) {
    return res.status(400).send("Missing encrypted_order_id");
  }

  try {
    const orderId = BarayService.decryptOrderId(encrypted_order_id);

    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).send("Order not found");
    }

    if (order.status !== "completed") {
      order.status = "completed";
      order.bank = bank;
      await order.save();

      // Enroll user
      await User.findByIdAndUpdate(order.userId, {
        isEnrolled: true,
        enrolledAt: new Date(),
      });
    }

    res.status(200).send("OK");
  } catch (error) {
    console.error("Webhook Error:", error);
    res.status(500).send("Webhook processing failed");
  }
});

export default router;
