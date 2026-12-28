import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import profile from "@/data/profileData.json";

const links = [
  { name: "GitHub", Icon: FaGithub, href: profile.socialLinks.github },
  { name: "LinkedIn", Icon: FaLinkedin, href: profile.socialLinks.linkedin },
  { name: "X", Icon: FaXTwitter, href: profile.socialLinks.twitter },
];

export default function Socials() {
  return (
    <div className="socials">
      {links.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
          <Icon aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
