import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { validateLogin } from "../utils/validators";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validateLogin(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      setServerError("");
      setLoading(true);
      await login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });
      const destination = location.state?.from?.pathname || "/dashboard";
      navigate(destination, { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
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
        <PasswordInput
          id="login-password"
          label="Password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />
        <Alert>{serverError}</Alert>
        <Button type="submit" disabled={loading} className="w-full py-3">
          {loading ? "Signing in..." : "Login"}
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
