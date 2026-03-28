import React, { useState } from "react";

function App() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("send");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const sendOTP = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: `+91${phone}` }),
      });

      const data = await res.json();
      if (res.ok) {
        setStep("verify");
        setMessage("OTP sent successfully!");
      } else {
        setMessage(data.message || "Error sending OTP");
      }
    } catch (err) {
      setMessage("Server error");
    }
    setLoading(false);
  };

  const verifyOTP = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: `+91${phone}`, otp }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("OTP verified! Login Successful 🎉");
        setStep("done");
      } else {
        setMessage(data.message || "OTP verification failed");
      }
    } catch (err) {
      setMessage("Server error");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h2>OTP Login / Signup</h2>

      {message && <p className="msg">{message}</p>}

      {step === "send" && (
        <>
          <input
            type="text"
            placeholder="Enter 10-digit Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength="10"
          />
          <button onClick={sendOTP} disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </>
      )}

      {step === "verify" && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength="6"
          />
          <button onClick={verifyOTP} disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </>
      )}

      {step === "done" && <h3>Welcome! You are logged in 🔐</h3>}
    </div>
  );
}

export default App;
