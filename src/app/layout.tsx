import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kushal Gupta — AI & Machine Learning Engineer",
  description:
    "Portfolio of Kushal Gupta — B.Tech CSE (AIML) student building end-to-end AI applications with deep learning, computer vision, NLP, and full-stack web technologies.",
  keywords: [
    "Kushal Gupta",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "NLP",
    "Full Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: "Kushal Gupta" }],
  openGraph: {
    title: "Kushal Gupta — AI & Machine Learning Engineer",
    description:
      "Building intelligent systems with deep learning, computer vision, NLP, and modern web technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kushal Gupta — AI & Machine Learning Engineer",
    description:
      "Building intelligent systems with deep learning, computer vision, NLP, and modern web technologies.",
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
