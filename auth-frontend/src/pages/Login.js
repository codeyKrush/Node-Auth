/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { isValidEmail } from "../utils/validation";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!isValidEmail(form.email)) return setError("Invalid email");
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="app-container">
      <div className="auth-split-container">
        {/* Left Side: Welcome Panel */}
        <div className="auth-panel panel-overlay">
          <h2>Welcome Back!</h2>
          <p>
            To keep connected with us please login with your personal info
          </p>
          <button className="btn-ghost" onClick={() => navigate("/register")}>
            Sign Up
          </button>
        </div>

        {/* Right Side: Login Form */}
        <div className="auth-panel panel-form">
          <h2 style={{color: 'var(--primary-color)'}}>Sign In</h2>
          {error && <span className="error-msg">{error}</span>}
          
          <form onSubmit={submit}>
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <a href="#" style={{fontSize: '12px', color: '#666', textDecoration:'none', alignSelf:'flex-end', marginBottom:'10px'}}>Forgot your password?</a>
            <button>Sign In</button>
          </form>
        </div>
      </div>
    </div>
  );
}