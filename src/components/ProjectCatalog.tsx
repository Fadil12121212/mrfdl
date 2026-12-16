import Image from "next/image";

export interface ProjectItem {
  index: string;
  name: string;
  category: string;
  description: string;
  metrics: string[];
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

function FallbackPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[#F3F3F1] p-5 transition-transform duration-300 group-hover:scale-[1.02] dark:bg-[#18181B]"
    >
      <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-2.5 font-mono text-[11px] text-[#52525B] dark:border-[#27272A] dark:text-[#A1A1AA]">
        <span>{project.category}</span>
        <span className="text-[#0F766E] dark:text-[#14B8A6]">LIVE</span>
      </div>

      <div className="my-auto py-3">
        <p className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
          {project.appUrl.replace("https://", "")}
        </p>
        <p className="mt-1 text-lg font-bold tracking-tight text-[#111113] dark:text-[#FAFAFA]">
          {project.name}
        </p>
      </div>

      <div className="grid grid-cols-3 divide-x divide-[#E4E4E0] rounded-lg border border-[#E4E4E0] bg-[#FFFFFF] dark:divide-[#27272A] dark:border-[#27272A] dark:bg-[#111113]">
        {project.metrics.map((metric) => (
          <div
            key={metric}
            className="truncate px-2.5 py-2 font-mono text-[10px] font-medium tabular-nums text-[#111113] dark:text-[#FAFAFA]"
          >
            {metric}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectCatalog({ projects }: ProjectCatalogProps) {
  return (
    <section id="proyek" className="mt-16 scroll-mt-24 sm:mt-24">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4E4E0] pb-4 dark:border-[#27272A]">
        <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111113] dark:text-[#FAFAFA] sm:text-2xl">
          Proyek Unggulan
        </h2>
        <span className="font-mono text-xs font-medium tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
          02 PROYEK UNGGULAN · LIVE
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#111113] dark:hover:border-[#FAFAFA]/30"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E4E4E0] bg-[#F3F3F1] dark:border-[#27272A] dark:bg-[#18181B]">
                {project.hasPreviewImage ? (
                  <Image
                    src={project.previewImage}
                    alt={`Pratinjau antarmuka ${project.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <FallbackPreview project={project} />
                )}
              </div>

              <div className="p-6 pb-0 sm:p-7 sm:pb-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-block rounded-md border border-[#E4E4E0] bg-[#F3F3F1] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
                    {project.index}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-[-0.02em] text-[#111113] dark:text-[#FAFAFA]">
                  {project.index} · {project.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="p-6 pt-5 sm:p-7 sm:pt-6">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E4E4E0] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-[#52525B] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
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
