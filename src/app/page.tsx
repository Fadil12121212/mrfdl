import { ThemeToggle } from "@/components/ThemeToggle";

interface ProjectItem {
  name: string;
  category: string;
  description: string;
  appUrl?: string;
  sourceUrl: string;
  techStack: string[];
}

interface TechnicalPrinciple {
  title: string;
  description: string;
}

const GITHUB_PROFILE_URL = "https://github.com/Fadil12121212";

function getOptionalUrl(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

const TECHNICAL_PRINCIPLES: TechnicalPrinciple[] = [
  {
    title: "Pemrosesan Lokal",
    description:
      "Mengutamakan eksekusi langsung di browser pengguna untuk menjaga privasi berkas dan kecepatan akses.",
  },
  {
    title: "Antarmuka Tanpa Gangguan",
    description:
      "Tata letak fokus pada fungsi utama tanpa iklan, pop-up, maupun langkah pendaftaran yang rumit.",
  },
  {
    title: "Tumpukan Modern",
    description:
      "Dibangun di atas TypeScript, Next.js App Router, dan Tailwind CSS.",
  },
];

export default function HomePage() {
  const bacaberkasUrl = getOptionalUrl(process.env.NEXT_PUBLIC_BACABERKAS_URL);
  const simpanklipUrl = getOptionalUrl(process.env.NEXT_PUBLIC_SIMPANKLIP_URL);

  const projects: ProjectItem[] = [
    {
      name: "RawatMotor",
      category: "Web App · PWA Offline",
      description:
        "Buku servis digital & inspektor anatomi motor Indonesia—katalog 80 model & spesifikasi OEM, 42 suku cadang pemicu ganda KM & bulan, foto asli IndexedDB, pajak STNK (.ics), serta sertifikat rawat .PNG.",
      appUrl: "https://rawatmotor-dusky.vercel.app",
      sourceUrl: "https://github.com/Fadil12121212/rawatmotor",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "IndexedDB", "PWA"],
    },
    {
      name: "RapiGambar",
      category: "Web App · Client-Side WASM",
      description:
        "Studio olah gambar langsung di browser—hapus latar AI (BRIA RMBG-1.4), kompresi massal .ZIP, konversi format, preset pas foto, dan pembersih metadata EXIF/GPS.",
      appUrl: "https://rapigambar.vercel.app",
      sourceUrl: "https://github.com/Fadil12121212/rapigambar",
      techStack: ["Next.js", "TypeScript", "ONNX / WASM"],
    },
    {
      name: "BacaBerkas",
      category: "Web App · Utilitas Dokumen",
      description:
        "Utilitas web untuk membaca, memeriksa, dan mengolah dokumen secara cepat langsung di perangkat tanpa unggah ke server.",
      appUrl: bacaberkasUrl,
      sourceUrl: "https://github.com/Fadil12121212/bacaberkas",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      name: "SimpanKlip",
      category: "Web App · Arsip Tautan",
      description:
        "Aplikasi web untuk menyimpan, mengelompokkan, dan mengarsipkan tautan serta klip media secara terstruktur.",
      appUrl: simpanklipUrl,
      sourceUrl: "https://github.com/Fadil12121212/simpanklip",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      name: "Student Deadline Reminder",
      category: "Mobile · Flutter",
      description:
        "Aplikasi pengingat tenggat tugas kuliah yang ringkas dan terstruktur.",
      sourceUrl: "https://github.com/Fadil12121212/student-deadline-reminder",
      techStack: ["Flutter", "Dart"],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="h-14 border-b border-border bg-bg">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#"
            className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold tracking-tight text-text sm:gap-2.5 sm:text-sm"
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent font-mono text-sm font-bold text-white">
              m
            </span>
            <span className="whitespace-nowrap">Muhammad Ahmad Fadilah</span>
          </a>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-text-muted transition-colors hover:text-text"
            >
              GitHub
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 sm:py-20">
        <section className="max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Muhammad Ahmad Fadilah
          </h1>
          <p className="mt-2 text-base font-medium text-accent sm:text-lg">
            Full-Stack Web Developer &amp; UI/UX Designer
          </p>
          <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
            Saya Muhammad Ahmad Fadilah, mahasiswa Sistem Informasi dan
            pengembang aplikasi web yang membangun katalog utilitas berbasis
            browser (RapiGambar, BacaBerkas, SimpanKlip) serta aplikasi PWA
            local-first seperti RawatMotor menggunakan Next.js, TypeScript, dan
            Tailwind CSS.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#katalog"
              className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Lihat Katalog Aplikasi
            </a>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text transition-colors hover:border-text-muted"
            >
              Profil GitHub
            </a>
          </div>
        </section>

        <section id="katalog" className="mt-16 scroll-mt-10 sm:mt-20">
          <div className="mb-6 flex items-baseline justify-between border-b border-border pb-3">
            <h2 className="text-lg font-semibold tracking-tight text-text">
              Katalog Utilitas &amp; Proyek Pilihan
            </h2>
            <span className="font-mono text-xs text-text-muted">
              {projects.length} proyek
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.name}
                className="flex flex-col justify-between rounded-lg border border-border bg-surface p-6"
              >
                <div>
                  <span className="inline-block rounded bg-badge-bg px-2 py-0.5 font-mono text-xs text-text-muted">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-text">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.appUrl ? (
                      <a
                        href={project.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
                      >
                        Buka Aplikasi
                      </a>
                    ) : null}
                    <a
                      href={project.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-md border border-border bg-bg px-3.5 py-2 text-xs font-medium text-text transition-colors hover:border-text-muted"
                    >
                      Kode Sumber
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 sm:mt-20">
          <div className="mb-6 border-b border-border pb-3">
            <h2 className="text-lg font-semibold tracking-tight text-text">
              Pendekatan Teknis
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TECHNICAL_PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="rounded-lg border border-border bg-surface p-5"
              >
                <h3 className="text-sm font-semibold text-text">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-bg py-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-text-muted sm:px-6">
          <span>© 2026 Muhammad Ahmad Fadilah</span>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono transition-colors hover:text-text"
          >
            github.com/Fadil12121212
          </a>
        </div>
      </footer>
    </div>
  );
}
