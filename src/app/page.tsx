import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { ProjectCatalog, type ProjectItem } from "@/components/ProjectCatalog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/profile";

const GITHUB_PROFILE_URL = "https://github.com/Fadil12121212";
const RAWATMOTOR_URL = "https://rawatmotor-dusky.vercel.app";
const RAPIGAMBAR_URL = "https://rapigambar.vercel.app";

const TECH_STACK_GROUPS = [
  {
    index: "01 / FRONTEND & UI",
    title: "Frontend & UI",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma"],
  },
  {
    index: "02 / BROWSER & LOCAL-FIRST",
    title: "Browser & Local-First",
    items: [
      "IndexedDB",
      "Service Worker (PWA)",
      "WebAssembly / ONNX",
      "HTML5 Canvas",
    ],
  },
  {
    index: "03 / WORKFLOW & CLOUD",
    title: "Workflow & Cloud",
    items: ["Git", "GitHub", "Vercel"],
  },
];

function publicAssetExists(...segments: string[]): boolean {
  return existsSync(path.join(process.cwd(), "public", ...segments));
}

export default function HomePage() {
  const contactEmail = CONTACT_EMAIL.trim();
  const linkedInUrl = LINKEDIN_URL.trim();

  const hasCv = publicAssetExists("CV-Muhammad-Ahmad-Fadilah.pdf");
  const hasProfilePhoto = publicAssetExists("images", "profil.webp");
  const hasRawatMotorPreview = publicAssetExists("images", "rawatmotor.webp");
  const hasRapiGambarPreview = publicAssetExists("images", "rapigambar.webp");

  const projects: ProjectItem[] = [
    {
      index: "01",
      name: "RawatMotor",
      category: "WEB APP · OFFLINE PWA",
      description:
        "Buku servis digital dan inspektor anatomi motor Indonesia berbasis local-first. Mencakup katalog 80+ model motor beserta spesifikasi OEM, pelacakan 42 komponen dengan pemicu ganda kilometer & bulan, penyimpanan foto asli di IndexedDB, pengingat pajak STNK/SIM C (.ics), Mode Bengkel, serta ekspor Sertifikat Rawat beresolusi tinggi (.PNG).",
      metrics: ["80+ Model Motor", "42 Suku Cadang", "100% Offline PWA"],
      previewImage: "/images/rawatmotor.webp",
      hasPreviewImage: hasRawatMotorPreview,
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
      previewImage: "/images/rapigambar.webp",
      hasPreviewImage: hasRapiGambarPreview,
      appUrl: RAPIGAMBAR_URL,
      sourceUrl: "https://github.com/Fadil12121212/rapigambar",
      techStack: ["Next.js", "TypeScript", "ONNX Runtime", "WebAssembly"],
    },
  ];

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
            className="flex shrink-0 items-center gap-2 sm:gap-4"
          >
            <a
              href="#tentang"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] md:inline-flex"
            >
              Tentang
            </a>
            <a
              href="#keahlian"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] md:inline-flex"
            >
              Keahlian
            </a>
            <a
              href="#proyek"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] md:inline-flex"
            >
              Proyek
            </a>
            <a
              href="#kontak"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] md:inline-flex"
            >
              Kontak
            </a>
            <ThemeToggle />
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-10 items-center gap-1 rounded-lg border border-[#E4E4E0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#111113] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
            >
              <span>GitHub</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-20">
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#52525B] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#A1A1AA]">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-emerald-500"
              />
              <span>TERBUKA UNTUK KOLABORASI &amp; MAGANG</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-[#111113] dark:text-[#FAFAFA] sm:text-5xl">
              Muhammad Ahmad Fadilah
            </h1>

            <p className="mt-3 text-lg font-medium text-[#0F766E] dark:text-[#14B8A6] sm:text-xl">
              Full-Stack Web Developer &amp; UI/UX Designer
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Berfokus pada pengembangan aplikasi web yang tidak hanya
              fungsional, tetapi juga cepat, menjaga privasi data di perangkat
              pengguna, dan menghadirkan pengalaman antarmuka yang bersih.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#111113] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111113]/90 dark:bg-[#FAFAFA] dark:text-[#111113] dark:hover:bg-[#FAFAFA]/90"
              >
                Lihat Proyek Unggulan
              </a>
              <a
                href="#kontak"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#E4E4E0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#111113] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
              >
                Hubungi Saya
              </a>
              {hasCv ? (
                <a
                  href="/CV-Muhammad-Ahmad-Fadilah.pdf"
                  download
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#E4E4E0] bg-[#F3F3F1] px-5 py-2.5 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
                >
                  Unduh CV
                </a>
              ) : null}
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs lg:max-w-none">
            <div className="rounded-2xl border border-[#E4E4E0] bg-[#FFFFFF] p-3 dark:border-[#27272A] dark:bg-[#111113]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#E4E4E0] bg-[#F3F3F1] dark:border-[#27272A] dark:bg-[#18181B]">
                {hasProfilePhoto ? (
                  <Image
                    src="/images/profil.webp"
                    alt="Foto profil Muhammad Ahmad Fadilah"
                    fill
                    priority
                    sizes="(max-width: 1024px) 320px, 340px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#111113] font-mono text-lg font-bold tracking-wider text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#111113]">
                      MAF
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#52525B] dark:text-[#A1A1AA]">
                      JAKARTA · ID
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-3 px-1 font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                Sistem Informasi · Universitas Bina Sarana Informatika
              </p>
            </div>
          </div>
        </section>

        <section id="tentang" className="mt-16 scroll-mt-24 sm:mt-24">
          <div className="mb-6 border-b border-[#E4E4E0] pb-4 dark:border-[#27272A]">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111113] dark:text-[#FAFAFA] sm:text-2xl">
              Tentang Saya
            </h2>
          </div>

          <div className="rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] p-6 dark:border-[#27272A] dark:bg-[#111113] sm:p-7">
            <p className="max-w-3xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Saya adalah mahasiswa Program Studi Sistem Informasi di{" "}
              <span className="font-medium text-[#111113] dark:text-[#FAFAFA]">
                Universitas Bina Sarana Informatika
              </span>{" "}
              yang mendalami rekayasa aplikasi web berarsitektur{" "}
              <span className="font-medium text-[#111113] dark:text-[#FAFAFA]">
                local-first
              </span>{" "}
              serta perancangan antarmuka yang ringkas. Dengan memindahkan
              komputasi dan penyimpanan langsung ke browser pengguna, aplikasi
              dapat berjalan responsif, bekerja secara offline, dan menjaga
              privasi data tetap berada di perangkat pemiliknya.
            </p>
          </div>
        </section>

        <section id="keahlian" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="mb-6 border-b border-[#E4E4E0] pb-4 dark:border-[#27272A]">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111113] dark:text-[#FAFAFA] sm:text-2xl">
              Keahlian &amp; Tech Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TECH_STACK_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] p-6 dark:border-[#27272A] dark:bg-[#111113]"
              >
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#0F766E] dark:text-[#14B8A6]">
                  {group.index}
                </p>
                <h3 className="mt-2 text-base font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#E4E4E0] bg-[#FAFAFA] px-2.5 py-1 font-mono text-[11px] text-[#52525B] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <ProjectCatalog projects={projects} />

        <section id="kontak" className="mt-16 scroll-mt-24 sm:mt-24">
          <div className="flex flex-col justify-between gap-5 rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] p-6 dark:border-[#27272A] dark:bg-[#111113] sm:flex-row sm:items-center sm:p-7">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                KOLABORASI &amp; KONTAK
              </p>
              <h2 className="mt-1.5 text-lg font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
                Tertarik berdiskusi mengenai proyek web, utilitas browser, atau
                kesempatan magang?
              </h2>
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
                <span>GitHub</span>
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
            <span aria-hidden="true">·</span>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#111113] dark:hover:text-[#FAFAFA]"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
