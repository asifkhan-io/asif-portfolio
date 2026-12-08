import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Asif Khan — Full-Stack Developer & AI Automation Enthusiast",
  description:
    "Asif Khan is a Software Engineering student focused on full-stack development, SaaS products, and AI-powered automation.",
  openGraph: {
    title: "Asif Khan — Full-Stack Developer & AI Automation Enthusiast",
    description:
      "A Software Engineering student building modern web applications, SaaS products, and AI-powered automation systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#top">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
