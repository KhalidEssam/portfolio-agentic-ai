import { FiArrowUpRight } from "react-icons/fi";
import profile from "@/data/profileData.json";
import SectionHeader from "./ui/SectionHeader";

export default function Founder() {
  const meet = profile.projects.find(project => project.name === "Rwaq Meet");
  if (!meet) return null;
  return (
    <section id="rawaq" className="section shell">
      <SectionHeader index="03" label="Founder" title="Building Rwaq Meet" />
      <div className="founder-layout">
        <div>
          <p className="lead">I built Rwaq Meet as a solo developer, from the mobile app people use to find a weekend plan to the dashboard hosts use to run the event.</p>
          <a href={meet.live} target="_blank" rel="noopener noreferrer" className="text-link mt-6">
            Visit Rwaq Meet <FiArrowUpRight />
          </a>
        </div>
        <div>
          <h3>For organizers</h3>
          <p>Hosts publish events, set capacity and manage ticket sales. Supabase Realtime keeps the attendee list up to date as staff scan QR tickets.</p>
          <h3>For communities</h3>
          <p>People can explore nearby events on a map, follow organizers and join groups around shared interests. I use Redis for caching and Expo to deliver mobile updates.</p>
          <p className="stack">{meet.technologies.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
