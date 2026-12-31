"use client";

import "@fontsource-variable/onest";
import "@fontsource/calistoga/latin-400.css";
import "@fontsource-variable/alexandria";
import "@fontsource-variable/readex-pro";
import "./globals.css";
import profileData from "@/data/profileData.json";
import { useArabic } from "@/hooks/useArabic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ar = useArabic();
  const { name, title: role, website, summary } = profileData.personal;
  const title = ar ? "خالد عصام | مطوّر برمجيات ومؤسّس رواق ميت" : `${name} | ${role}`;
  const description = ar
    ? "أنا خالد عصام، مطوّر برمجيات من القاهرة. أبني تطبيقات ويب وأنظمة خلفية وأدمج الذكاء الاصطناعي في منتجاتي. استكشف مشاريعي وخبراتي واسأل مساعدي الذكي."
    : summary;
  return (
    <html lang={ar ? "ar" : "en"} dir={ar ? "rtl" : "ltr"} className="dark" suppressHydrationWarning>
      <head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={Object.values(profileData.skills).flat().join(", ")} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <link rel="alternate" hrefLang="en" href={`${website}/`} />
        <link rel="alternate" hrefLang="ar" href={`${website}/ar`} />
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
