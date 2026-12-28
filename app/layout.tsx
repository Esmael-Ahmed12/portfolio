import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://esmaelahmed.appfactoryacademy.edu.et"),
  title: {
    default: "Esmael Ahmed Abdu — Full-Stack Engineer, AI Researcher & Head of App Factory Academy",
    template: "%s · Esmael Ahmed Abdu",
  },
  description:
    "Personal portfolio of Esmael Ahmed Abdu — Full-Stack Software Engineer, AI & ML Researcher, Lecturer in Information Systems at Wollo University (KIoT), and Head of App Factory Academy.",
  keywords: [
    "Esmael Ahmed Abdu",
    "Full-Stack Software Engineer",
    "AI Researcher",
    "Low-Resource NLP",
    "Amharic LLM",
    "App Factory Academy",
    "Wollo University",
    "Kombolcha Institute of Technology",
    "KIoT",
    "Next.js",
    "TypeScript",
    "Cloud Engineering",
  ],
  authors: [
    {
      name: "Esmael Ahmed Abdu",
      url: "https://esmaelahmed.appfactoryacademy.edu.et",
    },
  ],
  creator: "Esmael Ahmed Abdu",
  alternates: {
    canonical: "https://esmaelahmed.appfactoryacademy.edu.et",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://esmaelahmed.appfactoryacademy.edu.et",
    siteName: "Esmael Ahmed Abdu",
    title: "Esmael Ahmed Abdu — Full-Stack Engineer & AI Researcher",
    description:
      "Architecting production web & mobile systems, leading App Factory Academy (52+ trainees with Tulane University & Microsoft 4Afrika), and publishing in low-resource NLP & digital health.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Esmael Ahmed Abdu — Full-Stack Engineer & AI Researcher",
    description:
      "Full-Stack Software Engineer, AI/ML Researcher, and Head of App Factory Academy at Wollo University (KIoT).",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-[#0F172A] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
