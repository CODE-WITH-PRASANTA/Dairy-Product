import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiArrowRight,
  FiShield,
  FiRadio
} from "react-icons/fi";

import { FaUser } from "react-icons/fa";

import "./Login.css";

const AUTH_KEY = "isAdminAuthenticated";

const DEMO_USER = "Admin";
const DEMO_PASS = "12345";
const BRAND_NAME = "TOPLIFE DAIRY";
const BRAND_LOGO =
  "https://pub-58979253f0dd44bdb7143505ab3ffdbf.r2.dev/DairyLogo.webp";

// Demo Authentication
const authenticate = async (identifier, password) => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  return (
    identifier.trim().toLowerCase() === DEMO_USER.toLowerCase() &&
    password === DEMO_PASS
  );
};

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
    rememberMe: true
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const redirectTimer = useRef(null);

  // Redirect destination
  const destination =
    location.state?.from?.pathname &&
    location.state.from.pathname !== "/login"
      ? location.state.from.pathname
      : "/dashboard";

  // Already logged in
  useEffect(() => {
    const remembered = localStorage.getItem(AUTH_KEY) === "true";

    if (remembered) {
      sessionStorage.setItem(AUTH_KEY, "true");
    }

    if (sessionStorage.getItem(AUTH_KEY) === "true") {
      navigate(destination, { replace: true });
    }
  }, [navigate, destination]);

  // Clear redirect timer
  useEffect(() => {
    return () => clearTimeout(redirectTimer.current);
  }, []);

  // Input Change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    if (errorMessage) setErrorMessage("");
    if (infoMessage) setInfoMessage("");
  };

  // Login Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading || isSuccess) return;

    setIsLoading(true);
    setErrorMessage("");
    setInfoMessage("");

    try {
      const ok = await authenticate(formData.identifier, formData.password);

      if (!ok) {
        setErrorMessage("Incorrect username or password. Please try again.");
        return;
      }

      // Save Authentication
      sessionStorage.setItem(AUTH_KEY, "true");

      if (formData.rememberMe) {
        localStorage.setItem(AUTH_KEY, "true");
      } else {
        localStorage.removeItem(AUTH_KEY);
      }

      setIsSuccess(true);

      redirectTimer.current = setTimeout(() => {
        navigate(destination, { replace: true });
      }, 1200);
    } catch (err) {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Forgot Password
  const handleForgot = (e) => {
    e.preventDefault();

    setErrorMessage("");

    setInfoMessage(
      "Please contact the system administrator to reset your password."
    );
  };

  return (
    <div className="Login-container">
      {/* Success Overlay */}
      {isSuccess && (
        <div
          className="Login-success-overlay"
          role="status"
          aria-live="polite"
        >
          <div className="Login-success-card-3d">
            <div className="Login-success-icon-wrapper">
              <FiCheckCircle size={74} className="Login-success-icon" />
            </div>

            <h2 className="Login-success-title">Welcome back, {DEMO_USER}</h2>

            <p className="Login-success-subtitle">
              Signing you in to {BRAND_NAME} Admin Panel
            </p>

            <div className="Login-success-loader"></div>
          </div>
        </div>
      )}

      <div
        className={`Login-card-wrapper ${isSuccess ? "Login-blur" : ""}`}
      >
        {/* LEFT BRANDING SECTION */}
        <div
          className="Login-brand-section"
          style={{
            backgroundImage: `linear-gradient(
              165deg,
              rgba(6, 78, 43, 0.94) 0%,
              rgba(4, 52, 29, 0.98) 100%
            ), url(${BRAND_LOGO})`
          }}
        >
          <div className="Login-brand-decor" aria-hidden="true" />

          <div className="Login-brand-header">
            <div className="Login-logo-container">
              <div className="Login-logo-badge">
                <img
                  src={BRAND_LOGO}
                  alt={`${BRAND_NAME} Logo`}
                  className="Login-logo-img"
                />
              </div>

              <div className="Login-logo-text-group">
                <h2 className="Login-brand-title">{BRAND_NAME}</h2>
                <span className="Login-brand-subtitle">ADMIN PANEL</span>
              </div>
            </div>
          </div>

          <div className="Login-hero-content">
            <span className="Login-hero-tagline">
              <FiRadio className="Login-tagline-icon" />
              Pure. Fresh. Trusted.
            </span>

            <h1 className="Login-hero-heading">
              Every Product,
              <br />
              <span className="Login-hero-highlight">
                Expertly Managed.
              </span>
            </h1>

            <p className="Login-hero-description">
              Manage orders, inventory, ghee production, dairy supply chain,
              vendors, deliveries, and store settings from one unified
              dashboard.
            </p>

            <div className="Login-hero-stats">
              <div className="Login-hero-stat">
                <strong>100%</strong>
                <span>Pure Dairy</span>
              </div>

              <div className="Login-hero-stat">
                <strong>All</strong>
                <span>Odisha Delivery</span>
              </div>

              <div className="Login-hero-stat">
                <strong>1</strong>
                <span>Unified Panel</span>
              </div>
            </div>
          </div>

          <div className="Login-hero-footer">
            <p className="Login-secure-note">
              <FiShield className="Login-secure-icon" />
              Secure admin access only
            </p>
          </div>
        </div>

        {/* RIGHT LOGIN FORM SECTION */}
        <div className="Login-form-section">
          <div className="Login-avatar-container">
            <div className="Login-avatar-3d">
              <FaUser size={22} />
            </div>
          </div>

          <div className="Login-form-header">
            <h2>Welcome back</h2>

            <p>
              Sign in to manage dairy products, orders, and store content
            </p>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="Login-error-badge" role="alert">
              {errorMessage}
            </div>
          )}

          {/* Info Message */}
          {infoMessage && (
            <div className="Login-info-badge" role="status">
              {infoMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="Login-form">
            {/* Username */}
            <div className="Login-input-group">
              <FiMail className="Login-input-icon" size={18} />

              <input
                type="text"
                name="identifier"
                placeholder="Username (Admin)"
                aria-label="Username"
                value={formData.identifier}
                onChange={handleChange}
                autoComplete="username"
                autoFocus
                disabled={isLoading}
                required
              />
            </div>

            {/* Password */}
            <div className="Login-input-group">
              <FiLock className="Login-input-icon" size={18} />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                aria-label="Password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                disabled={isLoading}
                required
              />

              <button
                type="button"
                className="Login-password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>

            {/* Remember Me */}
            <div className="Login-form-options">
              <label className="Login-checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                />
                <span>Remember me</span>
              </label>

              <a
                href="#forgot"
                className="Login-forgot-link"
                onClick={handleForgot}
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="Login-submit-btn"
              disabled={isLoading || isSuccess}
            >
              {isLoading ? (
                <>
                  <span className="Login-spinner" aria-hidden="true" />
                  <span>Signing in…</span>
                </>
              ) : (
                <>
                  <span>Sign in to dashboard</span>
                  <FiArrowRight size={18} className="Login-btn-arrow" />
                </>
              )}
            </button>
          </form>

          <p className="Login-copyright">
            © 2026 {BRAND_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;