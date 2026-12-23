import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer, JsonLd } from "../components/studio/shared";
import { siteUrl, studio } from "../components/studio/data";
import Analytics from "../components/studio/analytics";
import SiteMotion from "../components/studio/site-motion";
import { InteriorFooter } from "../components/home/InteriorFooter";
import { Header } from "../components/studio/navigation/Header";
import "./globals.css";
import "./studio.css";
import "./motion.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Elevia Studio | Creative Branding & Marketing Agency",
  description:
    "Elevia Studio brings branding, marketing strategy and creative content together to help businesses build a distinctive presence and connect with the right audience.",
  icons: { icon: "/favicon-32x32.png" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Sora:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="studio-site" id="top">
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main-content">{children}</main>
          <InteriorFooter><Footer /></InteriorFooter>
          <SiteMotion />
          <Analytics id={process.env.NEXT_PUBLIC_GA_ID} />
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": siteUrl + "/#organization",
                name: studio.name,
                url: siteUrl,
                logo: siteUrl + " /elevia_logo.png",
                email: studio.email,
                telephone: studio.phone,
                sameAs: [
                  studio.instagram,
                  ...(studio.linkedin ? [studio.linkedin] : []),
                ],
              },
              {
                "@type": "WebSite",
                "@id": siteUrl + "/#website",
                name: studio.name,
                url: siteUrl,
                publisher: { "@id": siteUrl + "/#organization" },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
