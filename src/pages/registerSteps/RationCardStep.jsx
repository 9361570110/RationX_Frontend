import React, { useState } from "react";
import { demoUsers } from "../../data/demoData.js";
import "../../styles/Form.css";
 
export default function RationCardStep({ form, setForm, onNext, onBack }) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
 
  const autoFillIfFound = (rationNo) => {
    const match = demoUsers.find((u) => u.rationNo === rationNo);
    if (match) {
      setForm({ ...form, rationNo, name: match.name, email: match.email });
    } else {
      setForm({ ...form, rationNo, name: "", email: "" });
    }
  };
 
  const sendOtp = () => {
    if (!form.email) return alert("Enter email to send OTP");
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(otp);
    setEmailOtpSent(true);
    alert(`Email OTP sent: ${otp}`);
  };
 
  const verifyOtp = () => {
    if (form.emailOtp === generatedOtp) {
      alert("✅ Email verified");
      onNext();
    } else {
      alert("❌ Invalid Email OTP");
    }
  };
 
  return (
    <div className="form-box">
      <div className="step-sub">Ration card & Email verification</div>
 
      <input
        type="text"
        placeholder="Ration Card Number"
        value={form.rationNo}
        onChange={(e) => autoFillIfFound(e.target.value)}
      />
      <input
        type="text"
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <div className="otp-row">
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button type="button" className="btn-small" onClick={sendOtp}>Send OTP</button>
      </div>
      {emailOtpSent && (
        <div className="otp-row">
          <input
            type="text"
            placeholder="Enter Email OTP"
            value={form.emailOtp}
            onChange={(e) => setForm({ ...form, emailOtp: e.target.value })}
          />
          <button type="button" className="btn-small secondary" onClick={verifyOtp}>Verify</button>
        </div>
      )}
 
      <div className="form-actions">
        <button className="btn-cancel" onClick={onBack}>Back</button>
        {!emailOtpSent && <button className="btn-submit" onClick={sendOtp}>Next</button>}
      </div>
    </div>
  );
}
 