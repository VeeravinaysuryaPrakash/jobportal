// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const twilio = require("twilio");

const app = express();
const PORT = process.env.PORT || 5000;

// Twilio client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Middleware
app.use(cors());
app.use(express.json());

// In-memory OTP store (for demo only)
const otpStore = {}; // { "+919876543210": { otp: "123456", expiresAt: 123456789 } }

// Helper to generate 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// 📨 Send OTP
app.post("/api/send-otp", async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone number is required" });
    }

    const otp = generateOTP();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    // Save OTP in memory
    otpStore[phone] = { otp, expiresAt };

    // Send SMS via Twilio
    const message = await client.messages.create({
      body: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone, // must be E.164 format e.g. +919876543210
    });

    console.log("OTP sent:", message.sid);

    return res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("Error sending OTP:", err);
    return res.status(500).json({ message: "Failed to send OTP", error: err.message });
  }
});

// ✅ Verify OTP
app.post("/api/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ message: "Phone and OTP are required" });
  }

  const record = otpStore[phone];

  if (!record) {
    return res.status(400).json({ message: "No OTP requested for this number" });
  }

  const { otp: storedOtp, expiresAt } = record;

  if (Date.now() > expiresAt) {
    delete otpStore[phone];
    return res.status(400).json({ message: "OTP expired, please request a new one" });
  }

  if (otp !== storedOtp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  // OTP correct – you can create user / login here
  delete otpStore[phone]; // clear used OTP

  // Example: return a dummy token (replace with real JWT later)
  return res.json({
    message: "OTP verified successfully",
    token: "dummy-auth-token-for-" + phone,
  });
});

app.get("/", (req, res) => {
  res.send("Twilio OTP backend is running 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
