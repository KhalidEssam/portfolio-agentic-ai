import { FiArrowUp } from "react-icons/fi";
import profile from "@/data/profileData.json";

export default function Footer() {
  return (
    <footer className="shell">
      <span>© {new Date().getFullYear()} {profile.personal.name}</span>
      <a href="#hero" className="text-link">Back to top <FiArrowUp /></a>
    </footer>
  );
}
