import Image from "next/image";

export interface ProjectItem {
  name: string;
  category: string;
  description: string;
  previewImage: string;
  hasPreviewImage: boolean;
  appUrl: string;
  sourceUrl: string;
  techStack: string[];
}

interface ProjectCatalogProps {
  projects: ProjectItem[];
}

function ArrowUpRightIcon() {
  return (
    <span
      aria-hidden="true"
      className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      ↗
    </span>
  );
}

function MinimalPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[#F3F3F1] p-6 transition-transform duration-300 group-hover:scale-[1.02] dark:bg-[#18181B]"
    >
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[#D4D4CE] dark:bg-[#3F3F46]" />
        <span className="h-2 w-2 rounded-full bg-[#D4D4CE] dark:bg-[#3F3F46]" />
        <span className="h-2 w-2 rounded-full bg-[#D4D4CE] dark:bg-[#3F3F46]" />
      </div>

      <div className="my-auto">
        <p className="text-2xl font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
          {project.name}
        </p>
        <p className="mt-1 font-mono text-xs text-[#0F766E] dark:text-[#14B8A6]">
          {project.appUrl.replace("https://", "")}
        </p>
      </div>

      <div className="h-1.5 w-16 rounded-full bg-[#E4E4E0] dark:bg-[#27272A]" />
    </div>
  );
}

export function ProjectCatalog({ projects }: ProjectCatalogProps) {
  return (
    <section id="proyek" className="mt-20 scroll-mt-24 sm:mt-28">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
          Proyek Pilihan
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E4E0] bg-[#FFFFFF] transition-colors hover:border-[#111113]/30 dark:border-[#27272A] dark:bg-[#111113] dark:hover:border-[#FAFAFA]/25"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E4E4E0] bg-[#F3F3F1] dark:border-[#27272A] dark:bg-[#18181B]">
                {project.hasPreviewImage ? (
                  <Image
                    src={project.previewImage}
                    alt={`Pratinjau ${project.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <MinimalPreview project={project} />
                )}
              </div>

              <div className="p-7 pb-0">
                <span className="font-mono text-xs text-[#0F766E] dark:text-[#14B8A6]">
                  {project.category}
                </span>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="p-7 pt-6">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#F3F3F1] px-2.5 py-1 font-mono text-[11px] text-[#52525B] dark:bg-[#18181B] dark:text-[#A1A1AA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={project.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#0F766E]/90 dark:bg-[#14B8A6] dark:text-[#09090B] dark:hover:bg-[#14B8A6]/90"
                >
                  <span>Buka Aplikasi</span>
                  <ArrowUpRightIcon />
                </a>
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E0] bg-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
                >
                  <span>Kode Sumber</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
