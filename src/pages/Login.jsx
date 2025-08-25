import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";
import {
  demoUsers,
  demoEmployees,
  demoAdmins,
  saveSession
} from "../data/demoData";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select a role");
      return;
    }

    let matchedUser = null;

    if (role === "admin") {
      matchedUser = demoAdmins.find(
        (admin) => admin.email === email && admin.password === password
      );
    } else if (role === "user") {
      matchedUser = demoUsers.find(
        (user) => user.email === email && user.password === password
      );
    } else if (role === "staff") {
      matchedUser = demoEmployees.find(
        (emp) => emp.email === email && emp.password === password
      );
    }

    if (!matchedUser) {
      alert("Invalid credentials. Only demo users are allowed.");
      return;
    }

  saveSession({
  id: matchedUser.id,
  name: matchedUser.name,
  role: matchedUser.role,
  mobile: matchedUser.mobile
});


    if (role === "admin") {
      navigate("/admin-dashboard");
    } else if (role === "user") {
      navigate("/user-dashboard");
    } else if (role === "staff") {
      navigate("/staff-dashboard");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Login to RationX</h2>
      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="email"
          placeholder={role === "staff" ? "Enter Mobile Number" : "Enter Email"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="role-selection">
          <label>
            <input
              type="radio"
              name="role"
              value="admin"
              onChange={(e) => setRole(e.target.value)}
            />
            <span className="circle">Admin</span>
          </label>
          <label>
            <input
              type="radio"
              name="role"
              value="user"
              onChange={(e) => setRole(e.target.value)}
            />
            <span className="circle">User</span>
          </label>
          <label>
            <input
              type="radio"
              name="role"
              value="staff"
              onChange={(e) => setRole(e.target.value)}
            />
            <span className="circle">Staff</span>
          </label>
        </div>

        <button type="submit" className="btn-submit">
          Login
        </button>

        <p className="switch-link">
          Don’t have an account? <a href="/register">Register</a>
        </p>
      </form>
    </div>
  );
}
