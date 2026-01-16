import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { isValidEmail, isStrongPassword } from "../utils/validation";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(form.email)) return setError("Invalid email address");
    if (!isStrongPassword(form.password)) return setError("Password is too weak");

    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <div className="app-container">
      <div className="auth-split-container">
        {/* Left Side: Register Form */}
        <div className="auth-panel panel-form">
          <h2 style={{color: 'var(--primary-color)'}}>Create Account</h2>
          {error && <span className="error-msg">{error}</span>}

          <form onSubmit={submit}>
            <input
              placeholder="Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button>Sign Up</button>
          </form>
        </div>

        {/* Right Side: Hello Panel */}
        <div className="auth-panel panel-overlay">
          <h2>Hello, Friend!</h2>
          <p>
            Enter your personal details and start your journey with us
          </p>
          <button className="btn-ghost" onClick={() => navigate("/login")}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}