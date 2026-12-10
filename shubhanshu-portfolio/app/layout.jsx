import "./globals.css";
import "./details.css";
import "./knight.css";
import { Analytics } from "@vercel/analytics/react";
import { portfolioTitle, portrait, siteUrl } from "../lib/profile";

const description =
  "Explore the portfolio of Shubhanshu Singh, a full-stack developer in India. See projects including Dharitri and Sensei, his hackathon work, and his resume.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: portfolioTitle,
  description,
  authors: [{ name: "Shubhanshu Singh", url: siteUrl }],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  openGraph: {
    type: "profile",
    url: siteUrl,
    title: portfolioTitle,
    siteName: "Shubhanshu Singh",
    description,
    firstName: "Shubhanshu",
    lastName: "Singh",
    images: [portrait],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Shubhanshu__10",
    title: portfolioTitle,
    description,
    images: [portrait],
  },
};

export default function Layout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.classList.toggle('dark',localStorage.getItem('theme')!=='light')}catch{}",
          }}
        />
      </head>
      <body>
        <div className="aurora-background" aria-hidden="true" />
        <div className="site-content">{children}</div>
        <Analytics />
      </body>
    </html>
  );
}
