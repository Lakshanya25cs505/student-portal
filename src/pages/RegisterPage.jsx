import { useState } from "react";
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { collegeConfig } from "../config/collegeConfig";
import { registerStudent } from "../api/auth";
const initialForm = {
  firstName: "",
  lastName: "",
  studentId: "",
  email: "",
  dateOfBirth: "",
  password: "",
  confirmPassword: "",
  acceptedTerms: false,
};

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const updateField = (field) => (event) => {
    const value =
      event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!form.studentId.trim()) nextErrors.studentId = "Student ID is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.dateOfBirth) nextErrors.dateOfBirth = "Date of birth is required.";
    if (!form.password) {
      nextErrors.password = "Password is required.";
    } else if (form.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (!form.acceptedTerms) {
      nextErrors.acceptedTerms = "You must accept the terms to continue.";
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
    const fullName = `${form.firstName.trim()} ${form.lastName.trim()}`;

    const response = await registerStudent(
      fullName,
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
              Welcome, {form.firstName}. Your student details are ready for
              verification.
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
              {[
                ["firstName", "First Name", "Enter first name", "text"],
                ["lastName", "Last Name", "Enter last name", "text"],
                ["studentId", "Student ID", "Enter Student ID", "text"],
                ["email", "Email Address", "name@college.edu", "email"],
                ["dateOfBirth", "Date of Birth", "", "date"],
              ].map(([field, label, placeholder, type]) => (
                <div className="register-field" key={field}>
                  <label htmlFor={field}>{label}</label>
                  <input
                    id={field}
                    type={type}
                    value={form[field]}
                    onChange={updateField(field)}
                    placeholder={placeholder}
                    aria-invalid={Boolean(errors[field])}
                  />
                  {errors[field] && (
                    <span className="validation-message">{errors[field]}</span>
                  )}
                </div>
              ))}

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

              <div className="register-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className={`register-password ${errors.confirmPassword ? "input-error" : ""}`}>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={form.confirmPassword}
                    onChange={updateField("confirmPassword")}
                    placeholder="Confirm password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((visible) => !visible)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="validation-message">
                    {errors.confirmPassword}
                  </span>
                )}
              </div>
            </div>

            <label className="terms-row">
              <input
                type="checkbox"
                checked={form.acceptedTerms}
                onChange={updateField("acceptedTerms")}
              />
              <span>I agree to the Terms and Privacy Policy</span>
            </label>
            {errors.acceptedTerms && (
              <span className="validation-message">{errors.acceptedTerms}</span>
            )}
            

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
