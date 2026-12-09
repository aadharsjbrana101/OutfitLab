import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [notice, setNotice] = useState("");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errors = validateLogin(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setNotice("Login UI validated. Backend authentication connects in Sprint 3.");
  }

  return (
    <AuthCard title="Welcome Back" subtitle="Sign in to continue to your wardrobe">
      <form onSubmit={handleSubmit} noValidate>
        <Input
          id="login-email"
          label="Email Address"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
        />
        <Input
          id="login-password"
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />
        <Alert type="info">{notice}</Alert>
        <Button type="submit" className="w-full py-3">
          Login
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-400">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-purple-400 hover:underline">
          Sign Up
        </Link>
      </p>
    </AuthCard>
  );
}
