import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export function LoginPage() {
  const { signIn, register } = useStore();
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "student@example.com", password: "student123" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const user = mode === "login"
        ? await signIn(form.email, form.password)
        : await register(form.name, form.email, form.password);
      navigate(user.role === "admin" ? "/admin" : (location.state?.from || "/account"));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <div className="logo" style={{ textAlign: "center", marginBottom: "15px" }}>
            Shop<span>Nest</span>
          </div>
          <div className="auth-heading">
            <h1>{mode === "login" ? "Welcome Back" : "Create Account"}</h1>
            <p>{mode === "login" ? "Good to see you again. Sign in to your account." : "Fill in your details below to sign up."}</p>
          </div>
          {mode === "register" && <label>Full Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>}
          <label>Email Address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Password<div className="password-input"><input required minLength={8} type={showPassword ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label>
          {error && <div className="form-error">{error}</div>}
          <button className="button primary full">{mode === "login" ? "Sign In" : "Create Account"} <ArrowRight size={17} /></button>
          <div className="demo-note">Demo Credentials: Email: <strong>admin@shopnest.dev</strong> | Password: <strong>any password</strong></div>
          <p className="auth-switch">{mode === "login" ? "New to ShopNest?" : "Already have an account?"} <button type="button" onClick={() => setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Register here" : "Sign in here"}</button></p>
        </form>
      </div>
    </div>
  );
}

