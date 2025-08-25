import React, { useState } from "react";
import "../../styles/Form.css";
 
export default function RoleSelection({ form, setForm, onNext, onBack }) {
  const [role, setRole] = useState(form.role || "");
 
  const pick = (value) => setRole(value);
 
  const proceed = () => {
    if (!role) return alert("Please select a role.");
    setForm({ ...form, role });
    onNext();
  };
 
  return (
    <div className="form-box">
      <div className="step-sub">Choose your role</div>
      <div className="role-circles">
        <div className={`role-circle user ${role === "user" ? "role-selected" : ""}`} onClick={() => pick("user")}>User</div>
        <div className={`role-circle staff ${role === "staff" ? "role-selected" : ""}`} onClick={() => pick("staff")}>Staff</div>
        <div className={`role-circle admin ${role === "admin" ? "role-selected" : ""}`} onClick={() => pick("admin")}>Admin</div>
      </div>
      <div className="form-actions">
        <button className="btn-cancel" onClick={onBack}>Back</button>
        <button className="btn-submit" onClick={proceed}>Next</button>
      </div>
    </div>
  );
}
 