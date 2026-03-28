require("dotenv").config();
const express = require("express");
const cors = require("cors");
const twilio = require("twilio");

const app = express();
const PORT = process.env.OTP_PORT || process.env.PORT || 5000;

const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_PHONE_NUMBER = process.env.TWILIO_PHONE_NUMBER;

let client = null;
if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN) {
  client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
}

// Middleware
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// In-memory OTP store (for demo only)
const otpStore = {}; // { "+919876543210": { otp: "123456", expiresAt: 123456789 } }

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

app.post("/api/send-otp", async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ message: "Phone number is required" });
    }

    const otp = generateOTP();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
    otpStore[phone] = { otp, expiresAt };

    if (client && TWILIO_PHONE_NUMBER) {
      try {
        const message = await client.messages.create({
          body: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
          from: TWILIO_PHONE_NUMBER,
          to: phone,
        });
        console.log("OTP sent:", message.sid);
      } catch (err) {
        console.warn("Twilio send failed, falling back to demo mode:", err.message);
      }
    } else {
      console.warn("Twilio not configured. Running in demo mode: OTP not actually sent.");
    }

    return res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("Error sending OTP:", err);
    return res.status(500).json({ message: "Failed to send OTP", error: err.message });
  }
});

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

  delete otpStore[phone];
  return res.json({ message: "OTP verified successfully" });
});

app.get("/", (req, res) => {
  res.send("Twilio OTP backend is running");
});

app.listen(PORT, () => {
  console.log(`OTP Server running on http://localhost:${PORT}`);
});

