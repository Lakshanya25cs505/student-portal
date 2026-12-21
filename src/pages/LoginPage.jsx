import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LoginCard from "../components/LoginCard";
import { collegeConfig } from "../config/collegeConfig";

function LoginPage() {
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [recoveryValue, setRecoveryValue] = useState("");
  const [recoveryMessage, setRecoveryMessage] = useState("");

  return (
    <main
      className="login-page"
      style={{ "--campus-image": `url("${collegeConfig.campusImage}")` }}
    >
      <Header />
      <section className="campus-stage">
        <LoginCard onForgotPassword={() => setRecoveryOpen(true)} />
      </section>
      <Footer />

      {recoveryOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setRecoveryOpen(false);
          }}
        >
          <section className="recovery-modal" role="dialog" aria-modal="true">
            <button
              className="modal-close"
              type="button"
              aria-label="Close"
              onClick={() => setRecoveryOpen(false)}
            >
              ×
            </button>
            <h2>Password Recovery</h2>
            <p>Enter your Student ID or email to receive recovery instructions.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setRecoveryMessage(
                  recoveryValue.trim()
                    ? "If an account matches, recovery instructions have been sent."
                    : "Please enter your Student ID or email."
                );
              }}
            >
              <input
                type="text"
                value={recoveryValue}
                onChange={(event) => setRecoveryValue(event.target.value)}
                placeholder="Student ID or Email"
                autoFocus
              />
              {recoveryMessage && (
                <div className="recovery-message">{recoveryMessage}</div>
              )}
              <button className="login-button" type="submit">
                Send Recovery Link
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default LoginPage;
