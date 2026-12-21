import { collegeConfig } from "../config/collegeConfig";

function Footer() {
  return (
    <footer className="portal-footer">
      <span>{collegeConfig.slogan}</span>
    </footer>
  );
}

export default Footer;
