import React from "react";
import "../../styles/Form.css";
 
export default function MobilePasswordStep({ form, setForm, onNext, onBack }) {
  const proceed = () => {
    if (!form.mobile || !form.password) return alert("Enter mobile and set password.");
    onNext();
  };
 
  return (
    <div className="form-box">
      <div className="step-sub">Mobile & Password</div>
      <input
        type="text"
        placeholder="Mobile Number"
        value={form.mobile}
        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
      />
      <input
        type="password"
        placeholder="Set Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <div className="form-actions">
        <button className="btn-cancel" onClick={onBack}>Back</button>
        <button className="btn-submit" onClick={proceed}>Next</button>
      </div>
    </div>
  );
}
 