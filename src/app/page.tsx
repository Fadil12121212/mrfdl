import { existsSync } from "node:fs";
import path from "node:path";
import { CopyLinkButton } from "@/components/CopyLinkButton";
import { ProjectCatalog, type ProjectItem } from "@/components/ProjectCatalog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/data/profile";

const GITHUB_PROFILE_URL = "https://github.com/Fadil12121212";
const RAWATMOTOR_URL = "https://rawatmotor-dusky.vercel.app";
const RAPIGAMBAR_URL = "https://rapigambar.vercel.app";

const SKILLS = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "IndexedDB",
  "PWA",
  "WebAssembly",
  "Figma",
  "Git",
  "Vercel",
];

function publicAssetExists(...segments: string[]): boolean {
  return existsSync(path.join(process.cwd(), "public", ...segments));
}

export default function HomePage() {
  const contactEmail = CONTACT_EMAIL.trim();
  const linkedInUrl = LINKEDIN_URL.trim();

  const hasRawatMotorPreview = publicAssetExists("images", "rawatmotor.webp");
  const hasRapiGambarPreview = publicAssetExists("images", "rapigambar.webp");

  const projects: ProjectItem[] = [
    {
      name: "RawatMotor",
      category: "Offline PWA",
      description:
        "Buku servis digital dan inspektor anatomi motor Indonesia berbasis local-first. Dilengkapi katalog 80+ model motor, pelacakan 42 komponen dengan pemicu ganda kilometer & bulan, penyimpanan foto di IndexedDB, serta ekspor Sertifikat Rawat .PNG.",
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
      name: "RapiGambar",
      category: "Client-Side WASM",
      description:
        "Studio olah gambar yang berjalan sepenuhnya di browser tanpa mengunggah berkas ke server. Menyediakan hapus latar AI (BRIA RMBG-1.4), kompresi massal .ZIP, konversi format, preset pas foto, dan pembersih metadata EXIF/GPS.",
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
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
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
            className="flex shrink-0 items-center gap-3 sm:gap-5"
          >
            <a
              href="#tentang"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] sm:inline-flex"
            >
              Tentang
            </a>
            <a
              href="#proyek"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] sm:inline-flex"
            >
              Proyek
            </a>
            <a
              href="#keahlian"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] sm:inline-flex"
            >
              Keahlian
            </a>
            <a
              href="#kontak"
              className="hidden text-sm font-medium text-[#52525B] transition-colors hover:text-[#111113] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] sm:inline-flex"
            >
              Kontak
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6 sm:py-24">
        <section className="max-w-3xl">
          <p className="text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
            Halo, saya
          </p>

          <h1 className="mt-2 text-3xl font-bold leading-[1.1] tracking-tight text-[#111113] dark:text-[#FAFAFA] sm:text-5xl">
            Muhammad Ahmad Fadilah
          </h1>

          <p className="mt-3 text-lg font-medium text-[#0F766E] dark:text-[#14B8A6] sm:text-xl">
            Full-Stack Web Developer &amp; UI/UX Designer
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA] sm:text-lg">
            Saya berfokus pada pengembangan aplikasi web yang tidak hanya
            fungsional, tetapi juga cepat, menjaga privasi di perangkat
            pengguna, dan menghadirkan pengalaman digital yang bersih.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyek"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#111113] px-5 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:bg-[#111113]/90 dark:bg-[#FAFAFA] dark:text-[#111113] dark:hover:bg-[#FAFAFA]/90"
            >
              Lihat Proyek
            </a>
            <a
              href="#kontak"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#E4E4E0] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#111113] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
            >
              Hubungi Saya
            </a>
          </div>
        </section>

        <section id="tentang" className="mt-20 scroll-mt-24 sm:mt-28">
          <h2 className="text-2xl font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
            Tentang Saya
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Saya mahasiswa Program Studi Sistem Informasi di{" "}
            <span className="font-medium text-[#111113] dark:text-[#FAFAFA]">
              Universitas Bina Sarana Informatika
            </span>{" "}
            yang gemar membangun aplikasi web modern langsung di browser.
            Ketertarikan utama saya adalah merancang utilitas yang cepat diakses,
            dapat berjalan secara offline dengan pendekatan local-first, serta
            nyaman digunakan tanpa kerumitan antarmuka.
          </p>
        </section>

        <ProjectCatalog projects={projects} />

        <section id="keahlian" className="mt-20 scroll-mt-24 sm:mt-28">
          <h2 className="text-2xl font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
            Keahlian
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-[#E4E4E0] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-medium text-[#111113] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#FAFAFA]"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section id="kontak" className="mt-20 scroll-mt-24 sm:mt-28">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E4E4E0] bg-[#FFFFFF] p-7 dark:border-[#27272A] dark:bg-[#111113] sm:flex-row sm:items-center">
            <div className="max-w-lg">
              <h2 className="text-xl font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
                Mari Berkolaborasi
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Terbuka untuk diskusi proyek web, utilitas browser, maupun
                kesempatan magang.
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
