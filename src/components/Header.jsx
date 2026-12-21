import { GraduationCap } from "lucide-react";
import { useState } from "react";
import { collegeConfig } from "../config/collegeConfig";

function Header() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="portal-header">
      <div className="header-brand">
        {logoFailed ? (
          <div className="logo-fallback" aria-label="College logo">
            <GraduationCap size={38} strokeWidth={1.8} />
          </div>
        ) : (
          <img
            className="college-logo"
            src={collegeConfig.logo}
            alt={`${collegeConfig.collegeName} logo`}
            onError={() => setLogoFailed(true)}
          />
        )}
        <div className="college-name">{collegeConfig.collegeName}</div>
      </div>

      <div className="header-divider" aria-hidden="true" />
      <h1 className="portal-title">{collegeConfig.portalTitle}</h1>
    </header>
  );
}

export default Header;
