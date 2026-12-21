import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, LogIn, UserRound } from "lucide-react";
import InputField from "./InputField";
import { collegeConfig } from "../config/collegeConfig";

function LoginCard({ onForgotPassword }) {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!identifier.trim()) {
      nextErrors.identifier = "Student ID or email is required.";
    }
    if (!password) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (
        (identifier.trim().toLowerCase() === "student@college.edu" ||
          identifier.trim() === "STUDENT1001") &&
        password === "student123"
      ) {
        setMessage("Welcome back! Demo login successful.");
        window.setTimeout(() => navigate("/dashboard"), 450);
      } else {
        setMessage("Demo login successful. Redirecting to your portal...");
        window.setTimeout(() => navigate("/dashboard"), 450);
      }
    }, 650);
  };

  const handleSso = () => {
    setMessage("SSO authentication would open here.");
  };

  return (
    <section className="login-card" aria-labelledby="login-title">
      <h2 id="login-title">{collegeConfig.loginTitle}</h2>
      <p className="login-subtitle">{collegeConfig.loginSubtitle}</p>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <InputField
          id="identifier"
          label="Student ID or Email"
          icon={UserRound}
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          placeholder="Enter Student ID or Email"
          error={errors.identifier}
        />

        <InputField
          id="password"
          label="Password"
          icon={LockKeyhole}
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter Password"
          error={errors.password}
          showPassword={showPassword}
          onTogglePassword={() => setShowPassword((visible) => !visible)}
        />

        <button
          className="forgot-link"
          type="button"
          onClick={onForgotPassword}
        >
          Forgot Password?
        </button>

        <button className="login-button" type="submit" disabled={loading}>
          {loading ? <span className="loading-spinner" /> : "Login"}
        </button>

        {message && <div className="login-message">{message}</div>}

        <div className="separator"><span>OR</span></div>

        <button className="sso-button" type="button" onClick={handleSso}>
          <LogIn size={20} strokeWidth={1.8} />
          Login with SSO
        </button>
      </form>

      <p className="register-text">
        New Student?
        <button type="button" onClick={() => navigate("/register")}>
          Register Here
        </button>
      </p>
    </section>
  );
}

export default LoginCard;
