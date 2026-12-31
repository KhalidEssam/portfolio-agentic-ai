import { useArabic } from "@/hooks/useArabic";
import { FiArrowUpRight } from "react-icons/fi";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";
import Socials from "./ui/Socials";

export default function Contact() {
  const ar = useArabic();
  const { personal } = profile;
  return (
    <section id="contact" className="section shell">
      <SectionHeader index="06" label={ar ? "التواصل" : "Contact"} title={ar ? "لنبنِ شيئًا معًا." : "Let’s build together."} />
      <p>{ar ? "متاح للعمل بدوام كامل أو بعقد، ولتقديم الاستشارات." : "I’m open to full-time roles, contract work and consulting."}</p>
      <a className="email text-link" href={`mailto:${personal.email}`}><bdi dir="ltr">{personal.email}</bdi><FiArrowUpRight /></a>
      <div className="contact-links">
        <a dir="ltr" href={`tel:${personal.phone}`}>{personal.phone}</a>
        <span>{ar ? "القاهرة، مصر · عن بُعد" : `${personal.location} · Remote`}</span>
        <a dir="ltr" href={personal.website}>{new URL(personal.website).hostname}</a>
        <Socials />
      </div>
    </section>
  );
}
