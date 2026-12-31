import { useArabic } from "@/hooks/useArabic";
import { FiArrowUp } from "react-icons/fi";
import profile from "@/data/profileData.json";

export default function Footer() {
  const ar = useArabic();
  return (
    <footer className="shell">
      <span>© {new Date().getFullYear()} {ar ? "خالد عصام" : profile.personal.name}</span>
      <a href="#hero" className="text-link">{ar ? "أعلى الصفحة" : "Back to top"} <FiArrowUp /></a>
    </footer>
  );
}
