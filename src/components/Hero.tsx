import Image from "next/image";
import { FiArrowDown, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import illustration from "@/data/khaled-assistant.png";
import profile from "@/data/profileData.json";
import Socials from "./ui/Socials";

export default function Hero() {
  return (
    <section id="hero">
      <div className="shell hero-layout">
        <div className="intro">
          <p className="availability"><span />{profile.availability.status}</p>
          <h1>Hi, I’m <br /><span className="name">{profile.personal.name}.</span></h1>
          <p className="role">Full-stack developer <span>&amp;</span> founder</p>
          <p className="intro-copy">
            I build backend systems and AI-powered apps. I founded{" "}
            <a href="#rawaq">Rwaq Meet</a> to help people in Egypt find events and join local communities.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">View projects <FiArrowDown /></a>
            <a className="button" href="#contact">Get in touch <FiArrowUpRight /></a>
          </div>
          <div className="intro-meta">
            <Socials />
            <span className="location"><FiMapPin />{profile.personal.location}</span>
          </div>
        </div>
        <div className="hero-illustration">
          <Image src={illustration} alt="Khaled coding alongside his AI assistant"
            sizes="(max-width: 760px) 85vw, (max-width: 1440px) 43vw, 600px"
            loading="eager" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
