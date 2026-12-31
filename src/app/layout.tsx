import type { Metadata } from "next";
import "@fontsource-variable/onest";
import "@fontsource/calistoga/latin-400.css";
import "./globals.css";
import profileData from "@/data/profileData.json";

export const metadata: Metadata = {
  title: `${profileData.personal.name} | ${profileData.personal.title}`,
  description: profileData.personal.summary,
  keywords: Object.values(profileData.skills).flat().join(", "),
  openGraph: {
    title: `${profileData.personal.name} | ${profileData.personal.title}`,
    description: profileData.personal.summary,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Restore the saved palette before the first paint. */}
        <script>{`try {
          if (localStorage.getItem("portfolio-theme") === "light") {
            document.documentElement.classList.remove("dark");
          }
        } catch {}`}</script>
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
