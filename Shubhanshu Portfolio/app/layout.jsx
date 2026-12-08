import "./globals.css";
import "./details.css";
import "./knight.css";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  metadataBase: new URL("https://shubhanshu10.dev"),
  title: "Shubhanshu Singh | Full-Stack Developer",
  description:
    "Explore Shubhanshu Singh’s full-stack projects, engineering work and hackathons.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png" },
  openGraph: { type: "profile", images: ["/Picture.jpeg"] },
  twitter: {
    card: "summary_large_image",
    creator: "@Shubhanshu__10",
    images: ["/Picture.jpeg"],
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
