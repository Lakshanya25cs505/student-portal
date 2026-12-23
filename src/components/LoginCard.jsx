import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, UserRound } from "lucide-react";
import InputField from "./InputField";
import { loginStudent } from "../api/auth";
import { collegeConfig } from "../config/collegeConfig";

function LoginCard({ onForgotPassword }) {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!identifier.trim()) {
      nextErrors.identifier = "Email is required.";
    }
    if (!password) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);
    setMessage("");
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      await loginStudent(identifier.trim(), password);
      navigate("/dashboard");
    } catch (error) {
      setMessage(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-card" aria-labelledby="login-title">
      <h2 id="login-title">{collegeConfig.loginTitle}</h2>
      <p className="login-subtitle">{collegeConfig.loginSubtitle}</p>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <InputField
          id="identifier"
          label="Email"
          icon={UserRound}
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          placeholder="Enter Email"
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
