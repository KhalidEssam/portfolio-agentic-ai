import { useArabic } from "@/hooks/useArabic";
import { FiArrowUpRight } from "react-icons/fi";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";

export default function Founder() {
  const ar = useArabic();
  const meet = profile.projects.find(project => project.name === "Rwaq Meet");
  if (!meet) return null;
  return (
    <section id="rawaq" className="section shell">
      <SectionHeader index="03" label={ar ? "كمؤسّس" : "Founder"} title={ar ? "كيف بنيت رواق ميت" : "Building Rwaq Meet"} />
      <div className="founder-layout">
        <div>
          <p className="lead">{ar ? "طوّرت رواق ميت بنفسي، من تطبيق الهاتف الذي يساعد الناس على اختيار فعالية لعطلة نهاية الأسبوع إلى لوحة التحكم التي يدير منها المنظّمون فعالياتهم." : "I built Rwaq Meet as a solo developer, from the mobile app people use to find a weekend plan to the dashboard hosts use to run the event."}</p>
          <a href={meet.live} target="_blank" rel="noopener noreferrer" className="text-link mt-6">
            {ar ? "زر رواق ميت" : "Visit Rwaq Meet"} <FiArrowUpRight />
          </a>
        </div>
        <div>
          <h3>{ar ? "للمنظّمين" : "For organizers"}</h3>
          <p>{ar ? "ينشر المنظّمون الفعاليات ويحدّدون عدد الحضور ويديرون مبيعات التذاكر. وتتحدّث قائمة الحضور فورًا عبر Supabase Realtime عند مسح رموز التذاكر على البوابة." : "Hosts publish events, set capacity and manage ticket sales. Supabase Realtime keeps the attendee list up to date as staff scan QR tickets."}</p>
          <h3>{ar ? "للمجتمعات" : "For communities"}</h3>
          <p>{ar ? "يمكن للمستخدمين اكتشاف الفعاليات القريبة على الخريطة ومتابعة المنظّمين والانضمام إلى مجموعات تشاركهم اهتماماتهم. أستخدم Redis للتخزين المؤقت وExpo لإرسال تحديثات التطبيق." : "People can explore nearby events on a map, follow organizers and join groups around shared interests. I use Redis for caching and Expo to deliver mobile updates."}</p>
          <p className="stack">{meet.technologies.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
