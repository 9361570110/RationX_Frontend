import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "../styles/Form.css";
import { saveSession } from "../data/demoData.js";
 
export default function Otp() {
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const role = location?.state?.role || "user";
  const mobile = location?.state?.mobile || "";
 
  useEffect(() => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setSent(code);
    alert(`Login OTP: ${code}`);
  }, []);
 
  const verify = (e) => {
    e.preventDefault();
    if (otp !== sent) return alert("Invalid OTP");
    saveSession({ role, mobile });
    if (role === "admin") navigate("/admin-dashboard");
    else if (role === "staff") navigate("/staff-dashboard");
    else navigate("/user-dashboard");
  };
 
  return (
    <div className="form-container">
      <h2 className="form-title">Verify OTP</h2>
      <form className="form-box" onSubmit={verify}>
        <input
          type="text"
          placeholder={`Enter OTP sent to ${mobile || "your mobile"}`}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
        <button className="btn-submit" type="submit">Login</button>
        <div className="form-links">
          Wrong screen? <Link to="/login">Back to Login</Link>
        </div>
      </form>
    </div>
  );
}

 