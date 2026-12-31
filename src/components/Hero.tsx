import { useArabic } from "@/hooks/useArabic";
import { FiArrowDown, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import profile from "@/data/profileData.json";
import HeroConversation from "./HeroConversation";
import Socials from "./ui/Socials";

export default function Hero() {
  const ar = useArabic();
  return (
    <section id="hero">
      <div className="shell hero-layout">
        <div className="intro">
          <p className="availability"><span />{ar ? "متاح لفرص جديدة" : profile.availability.status}</p>
          <h1>{ar ? "أهلًا، أنا" : "Hi, I’m"} <br /><span className="name">{ar ? "خالد عصام" : profile.personal.name}.</span></h1>
          <p className="role">{ar ? <>مطوّر برمجيات <span>ومؤسّس</span> رواق ميت</> : <>Full-stack developer <span>&amp;</span> founder</>}</p>
          <p className="intro-copy">
            {ar ? (
              <>أطوّر أنظمة خلفية وتطبيقات تستخدم الذكاء الاصطناعي. أسّست <a href="#rawaq">رواق ميت</a> لمساعدة الناس في مصر على اكتشاف الفعاليات والانضمام إلى مجتمعات تشاركهم اهتماماتهم.</>
            ) : (
              <>I build backend systems and AI-powered apps. I founded <a href="#rawaq">Rwaq Meet</a> to help people in Egypt find events and join local communities.</>
            )}
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">{ar ? "شاهد مشاريعي" : "View projects"} <FiArrowDown /></a>
            <a className="button" href="#contact">{ar ? "تواصل معي" : "Get in touch"} <FiArrowUpRight /></a>
          </div>
          <div className="intro-meta">
            <Socials />
            <span className="location"><FiMapPin />{ar ? "القاهرة، مصر" : profile.personal.location}</span>
          </div>
        </div>
        <HeroConversation />
      </div>
    </section>
  );
}
