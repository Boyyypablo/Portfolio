import { useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { useLanguage } from "../context/LanguageContext";
import { projects, type Project } from "../data/projects";
import { Cascade } from "./Cascade";
import { GlowingLogo } from "./GlowingLogo";
import { SectionBackdrop } from "./SectionBackdrop";
import { SectionTitle } from "./pf";
import clusterLogo from "../projects/cluster/logo.png";

type FilterId = "all" | "cluster" | "nuuma" | "glowing";

function ProjectThumb({ project }: { project: Project }) {
  if (project.cover === "cluster-logo") {
    return (
      <div className="relative flex size-full items-center justify-center bg-[#141716] px-8">
        <img
          src="/imagens/cluster/hero.jpg"
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover opacity-30 transition-transform duration-500 group-hover:scale-110"
        />
        <img
          src={clusterLogo}
          alt={project.imageAlt}
          className="relative z-10 max-h-[58%] max-w-[76%] object-contain transition-transform duration-500 group-hover:scale-105"
          decoding="async"
          draggable={false}
        />
      </div>
    );
  }

  if (project.cover === "glowing-logo-light" && !project.image) {
    return (
      <div className="flex size-full items-center justify-center bg-[#faf7f0] px-8">
        <GlowingLogo size="cover" bg="light" />
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
      decoding="async"
      draggable={false}
    />
  );
}

export function Projects() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<FilterId>("all");

  const filters: { id: FilterId; label: string }[] = [
    { id: "all", label: t("portfolio.filter.all") },
    { id: "cluster", label: t("portfolio.filter.cluster") },
    { id: "nuuma", label: t("portfolio.filter.nuuma") },
    { id: "glowing", label: t("portfolio.filter.glowing") },
  ];

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.id === filter);

  return (
    <section
      id="projects"
      className="relative scroll-mt-[24px] overflow-hidden border-t border-frost/10 bg-arsenic py-[72px] lg:py-[88px]"
    >
      <SectionBackdrop variant="eclipse-rings" index="04" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[48px]">
        <SectionTitle index="04" title={t("portfolio.title")} description={t("portfolio.description")} />

        {/* Barra central de filtros uppercase */}
        <Cascade className="mb-[30px] flex flex-wrap items-center justify-center gap-[10px] sm:gap-[16px]">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full px-[18px] py-[7px] font-heading text-[13px] font-semibold tracking-[0.06em] uppercase backdrop-blur-sm transition-all duration-200 ${
                  active
                    ? "border border-frost/50 bg-outer text-frost shadow-md"
                    : "border border-frost/14 bg-charcoal/55 text-frost/75 hover:border-frost/35 hover:text-frost"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </Cascade>

        {/* Grade de projetos sobre superfície fosca iluminada */}
        <div className="grid gap-[24px] md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Cascade key={project.id} delay={idx * 90}>
              <Link
                to={project.path}
                className="ip-surface-dark group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-[4px] hover:border-frost/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sidebar">
                  <ProjectThumb project={project} />

                  {/* Overlay .portfolio-info do iPortfolio */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-charcoal/85 p-[16px] opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="self-start border border-frost/30 bg-outer px-[11px] py-[4px] font-heading text-[12.5px] font-semibold text-frost">
                      {project.title}
                    </span>

                    <span
                      aria-hidden
                      className="mx-auto flex size-[46px] items-center justify-center rounded-full border border-frost/50 bg-outer text-frost"
                    >
                      <ExternalLink className="size-[20px]" />
                    </span>

                    <p className="text-center text-[12.5px] font-medium text-frost/85">
                      {project.tags.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* Corpo do card */}
                <div className="flex flex-1 flex-col p-[22px]">
                  <h3 className="font-heading text-[19px] font-bold text-frost transition-colors group-hover:text-silver">
                    {project.title}
                  </h3>

                  <p className="mt-[8px] flex-1 text-[14px] leading-[1.65] text-frost/75">
                    {project.description[language]}
                  </p>

                  <div className="mt-[16px] flex flex-wrap gap-[6px]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[4px] border border-frost/14 bg-arsenic/80 px-[9px] py-[3px] font-mono text-[11.5px] text-frost/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="mt-[18px] inline-flex items-center gap-[6px] font-heading text-[13.5px] font-semibold text-frost transition-colors group-hover:text-silver">
                    <span>{t("projects.viewProject")}</span>
                    <ArrowRight
                      className="size-[15px] transition-transform duration-200 group-hover:translate-x-[3px]"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </Cascade>
          ))}
        </div>
      </div>
    </section>
  );
}
