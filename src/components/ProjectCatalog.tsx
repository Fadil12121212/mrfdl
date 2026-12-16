"use client";

import { useState } from "react";

export type FilterKey =
  | "all"
  | "web-pwa"
  | "full-stack"
  | "ai-wasm"
  | "ui-ux"
  | "mobile";

export interface ProjectItem {
  index: string;
  name: string;
  category: string;
  filter: Exclude<FilterKey, "all">;
  flagship?: boolean;
  description: string;
  metrics?: string[];
  showWireframe?: boolean;
  appUrl?: string;
  sourceUrl?: string;
  techStack: string[];
}

interface ProjectCatalogProps {
  projects: ProjectItem[];
}

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "web-pwa", label: "Web & PWA" },
  { key: "full-stack", label: "Full-Stack" },
  { key: "ai-wasm", label: "AI / WASM" },
  { key: "ui-ux", label: "UI/UX" },
  { key: "mobile", label: "Mobile" },
];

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

function TicketWireframePreview() {
  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-lg border border-[#27272A] bg-[#09090B] p-3 text-[#FAFAFA]"
    >
      <div className="flex items-center justify-between border-b border-[#27272A] pb-2 font-mono text-[10px] tracking-wider text-[#A1A1AA]">
        <span>E-TICKET · SEKTOR 12</span>
        <span className="text-[#14B8A6]">AKTIF</span>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-md border border-[#27272A] bg-[#111113] px-3 py-2">
        <div>
          <p className="text-xs font-semibold tracking-tight text-[#FAFAFA]">
            PERSIJA vs PERSEBAYA
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">
            GBK · KODE GR-2026-04
          </p>
        </div>
        <span className="rounded border border-[#27272A] bg-[#18181B] px-2 py-1 font-mono text-[10px] text-[#FAFAFA]">
          QR
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1 border-t border-[#27272A] pt-2 text-center font-mono text-[10px] text-[#A1A1AA]">
        <span>Beranda</span>
        <span className="font-semibold text-[#14B8A6]">Tiket</span>
        <span>Merch</span>
        <span>Away</span>
      </div>
    </div>
  );
}

export function ProjectCatalog({ projects }: ProjectCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.filter === activeFilter);

  const flagshipProjects = filtered.filter((p) => p.flagship);
  const supportingProjects = filtered.filter((p) => !p.flagship);

  const countLabel = `${String(filtered.length).padStart(2, "0")} PROYEK`;

  return (
    <section id="katalog" className="mt-16 scroll-mt-24 sm:mt-24">
      <div className="mb-6 flex flex-col gap-4 border-b border-[#E4E4E0] pb-4 dark:border-[#27272A]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold tracking-[-0.02em] text-[#111113] dark:text-[#FAFAFA] sm:text-2xl">
            Katalog Utilitas &amp; Proyek Pilihan
          </h2>
          <span className="font-mono text-xs font-medium tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
            {countLabel}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className="flex flex-wrap gap-1.5"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.key)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[#111113] bg-[#111113] text-[#FAFAFA] dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#111113]"
                    : "border-[#E4E4E0] bg-[#FFFFFF] text-[#52525B] hover:border-[#111113]/40 hover:text-[#111113] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#A1A1AA] dark:hover:border-[#FAFAFA]/30 dark:hover:text-[#FAFAFA]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {flagshipProjects.length > 0 ? (
        <div
          className={`grid grid-cols-1 gap-5 ${
            flagshipProjects.length > 1 ? "lg:grid-cols-2" : ""
          }`}
        >
          {flagshipProjects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col justify-between rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#111113] dark:hover:border-[#FAFAFA]/30 sm:p-7"
            >
              <div>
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

                {project.metrics && project.metrics.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 divide-y divide-[#E4E4E0] rounded-lg border border-[#E4E4E0] bg-[#F3F3F1] dark:divide-[#27272A] dark:border-[#27272A] dark:bg-[#18181B] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric}
                        className="px-3 py-2.5 font-mono text-xs font-medium tabular-nums text-[#111113] dark:text-[#FAFAFA]"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                ) : null}

                {project.showWireframe ? <TicketWireframePreview /> : null}
              </div>

              <div className="mt-6">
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

                {project.appUrl || project.sourceUrl ? (
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {project.appUrl ? (
                      <a
                        href={project.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#0F766E]/90 dark:bg-[#14B8A6] dark:text-[#09090B] dark:hover:bg-[#14B8A6]/90"
                      >
                        <span>Buka Aplikasi</span>
                        <ArrowUpRightIcon />
                      </a>
                    ) : null}
                    {project.sourceUrl ? (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E0] bg-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
                      >
                        <span>Kode Sumber</span>
                        <ArrowUpRightIcon />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {supportingProjects.length > 0 ? (
        <div
          className={`${
            flagshipProjects.length > 0 ? "mt-5" : ""
          } grid grid-cols-1 gap-5 md:grid-cols-3`}
        >
          {supportingProjects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col justify-between rounded-xl border border-[#E4E4E0] bg-[#FFFFFF] p-5 transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#111113] dark:hover:border-[#FAFAFA]/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md border border-[#E4E4E0] bg-[#F3F3F1] px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs font-medium tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
                    {project.index}
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-bold tracking-[-0.02em] text-[#111113] dark:text-[#FAFAFA]">
                  {project.index} · {project.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E4E4E0] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-[#52525B] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.appUrl || project.sourceUrl ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.appUrl ? (
                      <a
                        href={project.appUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-[#FAFAFA] transition-colors hover:bg-[#0F766E]/90 dark:bg-[#14B8A6] dark:text-[#09090B] dark:hover:bg-[#14B8A6]/90"
                      >
                        <span>Buka Aplikasi</span>
                        <ArrowUpRightIcon />
                      </a>
                    ) : null}
                    {project.sourceUrl ? (
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-[#E4E4E0] bg-[#FAFAFA] px-3 py-1.5 text-xs font-medium text-[#111113] transition-colors hover:border-[#111113]/40 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]/30"
                      >
                        <span>Kode Sumber</span>
                        <ArrowUpRightIcon />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
