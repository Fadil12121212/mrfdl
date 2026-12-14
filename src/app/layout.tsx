import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mrfdl.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "mrfdl — Katalog Utilitas Web",
  description:
    "Katalog utilitas web ringan, cepat, dan berjalan langsung di browser untuk produktivitas harian oleh mrfdl.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "mrfdl",
    title: "mrfdl — Katalog Utilitas Web",
    description:
      "Membangun utilitas web yang ringan, cepat, dan berjalan langsung di browser untuk produktivitas harian.",
  },
  twitter: {
    card: "summary",
    title: "mrfdl — Katalog Utilitas Web",
    description:
      "Membangun utilitas web yang ringan, cepat, dan berjalan langsung di browser untuk produktivitas harian.",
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
      <body className="min-h-full bg-bg text-text flex flex-col">
        {children}
      </body>
    </html>
  );
}
