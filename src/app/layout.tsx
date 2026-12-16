import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://muhammad-ahmad-fadilah.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  title: "Muhammad Ahmad Fadilah — Full-Stack Web Developer & UI/UX Designer",
  description:
    "Portofolio resmi Muhammad Ahmad Fadilah. Kumpulan aplikasi web utilitas berbasis browser, sistem kasir operasional, dan Progressive Web App (PWA) local-first berbasis Next.js dan TypeScript.",
  authors: [{ name: "Muhammad Ahmad Fadilah" }],
  creator: "Muhammad Ahmad Fadilah",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Muhammad Ahmad Fadilah",
    title: "Muhammad Ahmad Fadilah — Full-Stack Web Developer & UI/UX Designer",
    description:
      "Portofolio resmi Muhammad Ahmad Fadilah. Kumpulan aplikasi web utilitas berbasis browser, sistem kasir operasional, dan PWA local-first berbasis Next.js dan TypeScript.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ahmad Fadilah — Full-Stack Web Developer & UI/UX Designer",
    description:
      "Portofolio resmi Muhammad Ahmad Fadilah. Kumpulan aplikasi web utilitas berbasis browser, sistem kasir operasional, dan PWA local-first berbasis Next.js dan TypeScript.",
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem("mrfdl-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-[#FAFAFA] text-[#111113] flex flex-col dark:bg-[#09090B] dark:text-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}
