import { useArabic } from "@/hooks/useArabic";
import Image from "next/image";
import portrait from "@/data/avatar.png";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";

export default function About() {
  const ar = useArabic();
  const { languages, availability, personal } = profile;
  return (
    <section id="about" className="section shell">
      <SectionHeader index="02" label={ar ? "عنّي" : "About"} title={ar ? "من أنا؟" : "Who I am"} />
      <div className="about-layout">
        <Image src={portrait} alt={ar ? "خالد عصام" : personal.name} className="portrait" unoptimized />
        <div>
          <p className="lead">
            {ar ? "أنا مطوّر برمجيات أعيش في القاهرة، ولديّ أكثر من أربع سنوات من الخبرة في بناء تطبيقات الويب والأنظمة الخلفية." :
              `I’m a full-stack developer based in ${personal.location}, with over four years of experience building web applications and backend systems.`}
          </p>
          <p className="mt-5">
            {ar ? (
              <>طوّرت خدمات خلفية في <strong>BMC</strong> و<strong>EXOLN</strong> باستخدام NestJS وNode.js. أهتم بالأنظمة الموزّعة ودمج النماذج اللغوية في التطبيقات التي يستخدمها الناس يوميًا. وأسّست أيضًا <a className="accent" href="#rawaq">رواق ميت</a>.</>
            ) : (
              <>At <strong>BMC</strong> and <strong>EXOLN</strong>, I built backend services with NestJS and Node.js. I’m especially interested in distributed systems and integrating language models into production apps. I also founded <a className="accent" href="#rawaq">Rwaq Meet</a>.</>
            )}
          </p>
          <dl className="facts">
            <div><dt>{ar ? "أبحث عن" : "Looking for"}</dt><dd>{ar ? "مطوّر متكامل أول · قائد فريق هندسي · مهندس ذكاء اصطناعي وتعلّم آلة" : availability.preferredRoles.join(" · ")}</dd></div>
            <div><dt>{ar ? "التفرّغ" : "Availability"}</dt><dd>{ar ? "عن بُعد · بعد إشعار بأسبوعين" : `Remote · ${availability.noticePeriod}’ notice`}</dd></div>
            <div><dt>{ar ? "اللغات" : "Languages"}</dt><dd>{ar ? "العربية (اللغة الأم) · الإنجليزية (بطلاقة) · الإيطالية (متوسط)" : languages.map(l => `${l.language} (${l.proficiency.toLowerCase()})`).join(" · ")}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
