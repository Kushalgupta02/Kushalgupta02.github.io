import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kushal Gupta — Software Engineer | Backend & Full-Stack Developer",
  description:
    "Portfolio of Kushal Gupta — Software Engineer, former IBM ML Intern, and B.Tech CSE (AIML) undergraduate building FastAPI & Flask microservices, Next.js/React applications, PostgreSQL/MySQL backends, and applied AI systems.",
  keywords: [
    "Kushal Gupta",
    "Software Engineer",
    "Backend Developer",
    "Full Stack Developer",
    "FastAPI",
    "Python",
    "Java",
    "TypeScript",
    "Next.js",
    "PostgreSQL",
    "Docker",
    "Applied AI",
    "Portfolio",
  ],
  authors: [{ name: "Kushal Gupta" }],
  openGraph: {
    title: "Kushal Gupta — Software Engineer | Backend & Full-Stack Developer",
    description:
      "Building containerized FastAPI & Flask microservices, Next.js/React full-stack platforms, and applied AI systems.",
    url: "https://kushalgupta02.github.io",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kushal Gupta — Software Engineer | Backend & Full-Stack Developer",
    description:
      "Building containerized FastAPI & Flask microservices, Next.js/React full-stack platforms, and applied AI systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-neutral-950 text-neutral-100 font-sans antialiased selection:bg-cyan-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
