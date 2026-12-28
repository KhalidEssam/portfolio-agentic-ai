import { FiArrowDown, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import profile from "@/data/profileData.json";
import Socials from "./ui/Socials";
import HeroArt from "./HeroArt";

export default function Hero() {
  return (
    <section id="hero">
      <div className="shell hero-layout">
        <div className="intro">
          <p className="availability"><span />{profile.availability.status}</p>
          <h1>{profile.personal.name}<span>.</span></h1>
          <p className="role">Full-stack developer <span>&amp;</span> founder</p>
          <p className="intro-copy">
            I build scalable backends and AI-powered applications. I’m also the founder of{" "}
            <a href="#rawaq">Rwaq Meet</a>, a platform for events and communities in Egypt.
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
        <HeroArt />
      </div>
    </section>
  );
}
