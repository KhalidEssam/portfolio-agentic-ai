import Image from "next/image";
import portrait from "@/data/avatar.png";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";

export default function About() {
  const { languages, availability, personal } = profile;
  return (
    <section id="about" className="section shell">
      <SectionHeader index="02" label="About" title="Who I am" />
      <div className="about-layout">
        <Image src={portrait} alt={personal.name} className="portrait" unoptimized />
        <div>
          <p className="lead">
            I’m a full-stack developer based in {personal.location}, with over four years of
            experience building web applications and backend systems.
          </p>
          <p className="mt-5">
            At <strong>BMC</strong> and <strong>EXOLN</strong>, I built backend services with NestJS
            and Node.js. I’m especially interested in distributed systems and integrating language models
            into production apps. I also founded <a className="accent" href="#rawaq">Rwaq Meet</a>.
          </p>
          <dl className="facts">
            <div><dt>Looking for</dt><dd>{availability.preferredRoles.join(" · ")}</dd></div>
            <div><dt>Availability</dt><dd>Remote · {availability.noticePeriod}’ notice</dd></div>
            <div><dt>Languages</dt><dd>{languages.map(l => l.language + " (" + l.proficiency.toLowerCase() + ")").join(" · ")}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
