import { FiArrowUpRight } from "react-icons/fi";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";
import Socials from "./ui/Socials";

export default function Contact() {
  const { personal } = profile;
  return (
    <section id="contact" className="section shell">
      <SectionHeader index="06" label="Contact" title="Let’s build together." />
      <p>I’m open to full-time roles, contract work and consulting.</p>
      <a className="email text-link" href={`mailto:${personal.email}`}>{personal.email}<FiArrowUpRight /></a>
      <div className="contact-links">
        <a href={`tel:${personal.phone}`}>{personal.phone}</a>
        <span>{personal.location} · Remote</span>
        <a href={personal.website}>{new URL(personal.website).hostname}</a>
        <Socials />
      </div>
    </section>
  );
}
