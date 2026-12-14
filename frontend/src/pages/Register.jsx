import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { validateRegister } from "../utils/validators";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validateRegister(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (!acceptedTerms) {
      setServerError("Please accept the Terms and Conditions.");
      return;
    }

    try {
      setServerError("");
      setLoading(true);
      await register({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Create Your Account" subtitle="Join OutfitLab and build your digital wardrobe">
      <form onSubmit={handleSubmit} noValidate>
        <Input
          id="reg-name"
          label="Full Name"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          error={fieldErrors.name}
        />
        <Input
          id="reg-email"
          label="Email Address"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
        />
        <PasswordInput
          id="reg-password"
          label="Password"
          name="password"
          placeholder="At least 8 characters"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />
        <PasswordInput
          id="reg-confirm"
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={fieldErrors.confirmPassword}
        />
        <label className="mb-5 flex items-start gap-2.5 text-sm text-gray-400">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-1 accent-purple-600"
          />
          <span>
            I agree to the{" "}
            <Link to="/terms" className="text-purple-400 hover:underline">
              Terms and Conditions
            </Link>
          </span>
        </label>
        <Alert>{serverError}</Alert>
        <Button type="submit" disabled={loading} className="w-full py-3">
          {loading ? "Creating account..." : "Sign Up"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-400">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-purple-400 hover:underline">
          Login
        </Link>
      </p>
    </AuthCard>
  );
}
