import { Eye, EyeOff } from "lucide-react";

function InputField({
  id,
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  showPassword,
  onTogglePassword,
}) {
  const passwordInput = type === "password";

  return (
    <div className="field-group">
      <label htmlFor={id}>{label}</label>
      <div className={`input-shell ${error ? "input-error" : ""}`}>
        {Icon && <Icon className="input-icon" size={19} strokeWidth={1.8} />}
        <input
          id={id}
          type={passwordInput && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {passwordInput && (
          <button
            className="password-toggle"
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
      {error && (
        <span className="validation-message" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}

export default InputField;
