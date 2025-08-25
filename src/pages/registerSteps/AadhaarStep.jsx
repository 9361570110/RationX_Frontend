import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { saveSession } from "../../data/demoData.js";
import "../../styles/Form.css";
 
export default function AadhaarStep({ form, setForm, onBack }) {
  const [otpSent, setOtpSent] = useState(false);
  const [generated, setGenerated] = useState("");
  const navigate = useNavigate();
 
  const sendOtp = () => {
    if (!form.aadhaar || form.aadhaar.length < 12 || form.aadhaar.length > 12) return alert("Enter valid Aadhaar number (12 digits).");
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    setGenerated(otp);
    setOtpSent(true);
    alert(`Aadhaar OTP sent: ${otp}`);
  };
 
  const finish = () => {
    if (form.aadhaarOtp !== generated) return alert("Invalid Aadhaar OTP.");
    // Save minimal session & route to dashboard
    saveSession({ role: form.role, name: form.name, rationNo: form.rationNo });
    if (form.role === "admin") navigate("/admin-dashboard");
    else if (form.role === "staff") navigate("/staff-dashboard");
    else navigate("/user-dashboard");
  };
 
  return (
    <div className="form-box">
      <div className="step-sub">Aadhaar Verification</div>
      <div className="otp-row">
        <input
          type="text"
          placeholder="Aadhaar Number"
          value={form.aadhaar}
          onChange={(e) => setForm({ ...form, aadhaar: e.target.value })}
        />
        <button className="btn-small" type="button" onClick={sendOtp}>Send OTP</button>
      </div>
      {otpSent && (
        <div className="otp-row">
          <input
            type="text"
            placeholder="Enter Aadhaar OTP"
            value={form.aadhaarOtp}
            onChange={(e) => setForm({ ...form, aadhaarOtp: e.target.value })}
          />
          <button className="btn-small secondary" type="button" onClick={finish}>Verify & Finish</button>
        </div>
      )}
 
      <div className="form-actions">
        <button className="btn-cancel" onClick={onBack}>Back</button>
      </div>
 
      <div className="form-links">
        Already registered? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
 