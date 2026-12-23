import { useState } from "react";
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { collegeConfig } from "../config/collegeConfig";
import { registerStudent } from "../api/auth";
const initialForm = {
  name: "",
  email: "",
  password: "",
};

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.password) {
      nextErrors.password = "Password is required.";
    } else if (form.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    return nextErrors;
  };

  
const handleSubmit = async (event) => {
  event.preventDefault();

  const nextErrors = validate();
  setErrors(nextErrors);

  if (Object.keys(nextErrors).length) return;

  setLoading(true);

  try {
    const response = await registerStudent(
      form.name.trim(),
      form.email.trim(),
      form.password
    );

    console.log("Registration successful:", response);
    setSuccess(true);

  } catch (error) {
    setErrors({
      form: error.message || "Registration failed. Please try again."
    });
  } finally {
    setLoading(false);
  }
};


  if (success) {
    return (
      <main
        className="register-page"
        style={{ "--campus-image": `url("${collegeConfig.campusImage}")` }}
      >
        <Header />
        <section className="register-stage">
          <div className="register-card registration-success" role="status">
            <CheckCircle2 className="success-icon" size={58} />
            <h2>Registration Submitted</h2>
            <p>
              Welcome, {form.name}. Your account is ready for verification.
            </p>
            <button className="primary-button" type="button" onClick={() => navigate("/")}>
              Return to Login
            </button>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main
      className="register-page"
      style={{ "--campus-image": `url("${collegeConfig.campusImage}")` }}
    >
      <Header />
      <section className="register-stage">
        <div className="register-card">
          <button className="back-link" type="button" onClick={() => navigate("/")}>
            <ArrowLeft size={18} />
            Back to Login
          </button>

          <h2>Student Registration</h2>
          <p className="register-subtitle">
            Create your {collegeConfig.collegeName} student account
          </p>

          <form className="register-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="register-field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={updateField("name")}
                  placeholder="Enter name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <span className="validation-message">{errors.name}</span>
                )}
              </div>

              <div className="register-field">
                <label htmlFor="email">Email ID</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={updateField("email")}
                  placeholder="name@college.edu"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <span className="validation-message">{errors.email}</span>
                )}
              </div>

              <div className="register-field">
                <label htmlFor="password">Password</label>
                <div className={`register-password ${errors.password ? "input-error" : ""}`}>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={updateField("password")}
                    placeholder="Create a password"
                    aria-invalid={Boolean(errors.password)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <span className="validation-message">{errors.password}</span>
                )}
              </div>
            </div>

            {errors.form && (
  <span className="validation-message">
    {errors.form}
  </span>
)}
            <button className="primary-button" type="submit" disabled={loading}>
              {loading ? <span className="loading-spinner" /> : "Create Account"}
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default RegisterPage;
