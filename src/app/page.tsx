import { CopyLinkButton } from "@/components/CopyLinkButton";
import { ProjectCatalog, type ProjectItem } from "@/components/ProjectCatalog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/profile";

const GITHUB_PROFILE_URL = "https://github.com/Fadil12121212";
const RAWATMOTOR_URL = "https://rawatmotor-dusky.vercel.app";
const RAPIGAMBAR_URL = "https://rapigambar.vercel.app";

const HERO_METRICS = [
  "02 Proyek Aktif Terpublikasi",
  "Arsitektur Local-First & WASM",
  "Next.js · TypeScript · Tailwind CSS",
];

const TECHNICAL_PRINCIPLES = [
  {
    index: "01 / PEMROSESAN LOKAL",
    description:
      "Eksekusi langsung di browser (IndexedDB, WASM, Canvas) demi privasi berkas dan kecepatan respons.",
  },
  {
    index: "02 / ANTARMUKA TANPA GANGGUAN",
    description:
      "Fokus pada fungsi inti dan tipografi jelas tanpa iklan, pop-up, maupun pendaftaran rumit.",
  },
  {
    index: "03 / TUMPUKAN MODERN",
    description:
      "Dibangun dengan TypeScript, Next.js App Router, dan Tailwind CSS yang teruji serta mudah dipelihara.",
  },
];

const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    name: "RawatMotor",
    category: "WEB APP · OFFLINE PWA",
    description:
      "Buku servis digital dan inspektor anatomi motor Indonesia berbasis local-first. Mencakup katalog 80+ model motor beserta spesifikasi OEM, pelacakan 42 komponen dengan pemicu ganda kilometer & bulan, penyimpanan foto asli di IndexedDB, pengingat pajak STNK/SIM C (.ics), Mode Bengkel, serta ekspor Sertifikat Rawat beresolusi tinggi (.PNG).",
    metrics: ["80+ Model Motor", "42 Suku Cadang", "100% Offline PWA"],
    appUrl: RAWATMOTOR_URL,
    sourceUrl: "https://github.com/Fadil12121212/rawatmotor",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "IndexedDB",
      "Service Worker",
    ],
  },
  {
    index: "02",
    name: "RapiGambar",
    category: "WEB APP · CLIENT-SIDE WASM",
    description:
      "Studio pengolahan gambar yang berjalan sepenuhnya di browser pengguna tanpa mengunggah berkas ke server. Dilengkapi penghapus latar belakang berbasis AI (BRIA RMBG-1.4), kompresi massal dalam arsip .ZIP, konversi format modern, preset ukuran pas foto, serta pembersih metadata EXIF dan koordinat GPS.",
    metrics: ["ONNX / WASM", "Zero Server Upload", "Batch .ZIP"],
    appUrl: RAPIGAMBAR_URL,
    sourceUrl: "https://github.com/Fadil12121212/rapigambar",
    techStack: ["Next.js", "TypeScript", "ONNX Runtime", "WebAssembly"],
  },
];

export default function HomePage() {
  const contactEmail = CONTACT_EMAIL.trim();
  const linkedInUrl = LINKEDIN_URL.trim();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-[#E4E4E0] bg-[#FAFAFA]/85 backdrop-blur-md dark:border-[#27272A] dark:bg-[#09090B]/85">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#"
            className="inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[#111113] dark:text-[#FAFAFA]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#111113] font-mono text-xs font-semibold tracking-wider text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#111113]">
              MAF
            </span>
            <span className="hidden whitespace-nowrap sm:inline">
              Muhammad Ahmad Fadilah
            </span>
            <span className="whitespace-nowrap sm:hidden">
              M. Ahmad Fadilah
            </span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="flex shrink-0 items-center gap-2 sm:gap-5"
          >
            <a
              href="#katalog"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] md:inline-flex"
            >
              Katalog
            </a>
            <a
              href="#pendekatan"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] md:inline-flex"
            >
              Pendekatan
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-10 items-center gap-1 px-2 text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
            >
              <span>GitHub</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-20">
        <section>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#52525B] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#A1A1AA]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-500"
            />
            <span>TERBUKA UNTUK KOLABORASI &amp; MAGANG · JAKARTA, ID</span>
          </div>

          <h1 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#111113] dark:text-[#FAFAFA] sm:text-5xl">
            Muhammad Ahmad Fadilah
          </h1>

          <p className="mt-3 text-lg font-medium text-[#0F766E] dark:text-[#14B8A6] sm:text-xl">
            Full-Stack Web Developer &amp; UI/UX Designer
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Mahasiswa Sistem Informasi di Universitas Bina Sarana Informatika
            yang merancang dan membangun aplikasi web utilitas berbasis browser
            serta Progressive Web App (PWA) berarsitektur local-first. Berfokus
            pada kecepatan akses, privasi data di perangkat pengguna, dan
            antarmuka bersih menggunakan Next.js, TypeScript, serta Tailwind
            CSS.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#katalog"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#111113] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111113]/90 dark:bg-[#FAFAFA] dark:text-[#111113] dark:hover:bg-[#FAFAFA]/90"
            >
              Lihat Katalog Proyek
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#111113] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
            >
              <span>GitHub</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#E4E4E0] rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] dark:divide-[#27272A] dark:border-[#27272A] dark:bg-[#111113] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric}
                className="px-4 py-3.5 font-mono text-xs font-medium tabular-nums text-[#52525B] dark:text-[#A1A1AA]"
              >
                {metric}
              </div>
            ))}
          </div>
        </section>

        <ProjectCatalog projects={PROJECTS} />

        <section id="pendekatan" className="mt-16 scroll-mt-24 sm:mt-24">
          <div className="mb-6 border-b border-[#E4E4E0] pb-4 dark:border-[#27272A]">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111113] dark:text-[#FAFAFA] sm:text-2xl">
              Pendekatan Teknis
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#E4E4E0] rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] dark:divide-[#27272A] dark:border-[#27272A] dark:bg-[#111113] md:grid-cols-3 md:divide-x md:divide-y-0">
            {TECHNICAL_PRINCIPLES.map((principle) => (
              <div key={principle.index} className="p-6">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
                  {principle.index}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-5 rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] p-6 dark:border-[#27272A] dark:bg-[#111113] sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                KOLABORASI &amp; KONTAK CEPAT
              </p>
              <p className="mt-1.5 text-base font-semibold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
                Tertarik berdiskusi mengenai proyek web, utilitas browser, atau
                kesempatan magang?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {contactEmail ? (
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#0F766E]/90 dark:bg-[#14B8A6] dark:text-[#09090B] dark:hover:bg-[#14B8A6]/90"
                >
                  Kirim Email
                </a>
              ) : null}
              {linkedInUrl ? (
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E0] bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
                >
                  <span>LinkedIn</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
              ) : null}
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#111113] px-4 py-2 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111113]/90 dark:bg-[#FAFAFA] dark:text-[#111113] dark:hover:bg-[#FAFAFA]/90"
              >
                <span>Profil GitHub</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>
              <CopyLinkButton />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E4E0] bg-[#FAFAFA] py-6 dark:border-[#27272A] dark:bg-[#09090B]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 text-xs text-[#52525B] dark:text-[#A1A1AA] sm:px-6">
          <span>© 2026 Muhammad Ahmad Fadilah</span>
          <div className="flex items-center gap-3 font-mono">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#111113] dark:hover:text-[#FAFAFA]"
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={RAWATMOTOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#111113] dark:hover:text-[#FAFAFA]"
            >
              RawatMotor
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={RAPIGAMBAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#111113] dark:hover:text-[#FAFAFA]"
            >
              RapiGambar
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
