import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { skillCount, skillGroups, type SkillIcon } from "../data/skills";
import { prefersReducedMotion } from "../hooks/motion";
import { Cascade } from "./Cascade";
import { SectionBackdrop } from "./SectionBackdrop";
import { SectionTitle } from "./pf";

const PROGRESS_LEFT = [
  { key: "skills.bar.bi", val: 95 },
  { key: "skills.bar.sql", val: 92 },
  { key: "skills.bar.python", val: 85 },
] as const;

const PROGRESS_RIGHT = [
  { key: "skills.bar.react", val: 90 },
  { key: "skills.bar.apex", val: 90 },
  { key: "skills.bar.figma", val: 88 },
] as const;

function SkillLogo({ icon, size = 28 }: { icon: SkillIcon; size?: number }) {
  return (
    <span
      className="block shrink-0 overflow-hidden rounded-full ring-1 ring-black/15"
      style={{ width: size, height: size, backgroundColor: icon.bg ?? "#FFFFFF" }}
    >
      <img
        src={icon.src}
        alt=""
        loading="lazy"
        decoding="async"
        className={`size-full ${icon.className ?? "object-contain p-[18%]"}`}
      />
    </span>
  );
}

function ProgressRow({ label, val, visible }: { label: string; val: number; visible: boolean }) {
  return (
    <div>
      <div className="mb-[7px] flex items-center justify-between font-heading text-[12.5px] font-semibold tracking-[0.04em] text-frost uppercase">
        <span>{label}</span>
        <span className="font-mono text-[12.5px] text-frost/80">{val}%</span>
      </div>
      <div className="h-[10px] w-full overflow-hidden bg-sidebar/90">
        <div
          role="progressbar"
          aria-valuenow={val}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
          className="h-full bg-gradient-to-r from-outer via-silver to-frost/90 transition-[width] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: visible ? `${val}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(prefersReducedMotion);
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visible) return;
    const el = barsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const visibleIcons =
    activeGroup === "all"
      ? skillGroups.flatMap((group) => group.icons)
      : (skillGroups.find((group) => group.key === activeGroup)?.icons ?? []);

  return (
    <section
      id="skills"
      className="relative scroll-mt-[24px] overflow-hidden border-t border-frost/10 bg-arsenic py-[72px] lg:py-[88px]"
    >
      <SectionBackdrop variant="orbital-arcs" index="02" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[48px]">
        <SectionTitle index="02" title={t("skills.title")} description={t("skills.description")} />

        {/* Barras de progresso em painel fosco translúcido sobre os arcos orbitais */}
        <Cascade>
          <div
            ref={barsRef}
            className="ip-surface-dark grid gap-x-[36px] gap-y-[22px] p-[24px] sm:p-[32px] lg:grid-cols-2"
          >
            <div className="flex flex-col gap-[22px]">
              {PROGRESS_LEFT.map((item) => (
                <ProgressRow key={item.key} label={t(item.key)} val={item.val} visible={visible} />
              ))}
            </div>
            <div className="flex flex-col gap-[22px]">
              {PROGRESS_RIGHT.map((item) => (
                <ProgressRow key={item.key} label={t(item.key)} val={item.val} visible={visible} />
              ))}
            </div>
          </div>
        </Cascade>

        {/* Toolkit das 37 tecnologias com filtro em pílulas */}
        <div className="mt-[48px] border-t border-frost/12 pt-[36px]">
          <Cascade className="flex flex-wrap items-center justify-between gap-[14px]">
            <h3 className="font-heading text-[18px] font-bold text-frost">
              {t("tools.title")}{" "}
              <span className="ml-[6px] rounded-full border border-frost/20 bg-outer px-[10px] py-[2px] font-mono text-[12px] font-medium text-frost">
                {skillCount}
              </span>
            </h3>

            <div role="tablist" aria-label={t("tools.title")} className="flex flex-wrap gap-[8px]">
              <button
                type="button"
                role="tab"
                aria-selected={activeGroup === "all"}
                onClick={() => setActiveGroup("all")}
                className={`rounded-full border px-[14px] py-[6px] text-[12.5px] font-medium uppercase backdrop-blur-sm transition-colors ${
                  activeGroup === "all"
                    ? "border-frost/50 bg-outer text-frost"
                    : "border-frost/14 bg-charcoal/75 text-frost/75 hover:border-frost/35 hover:text-frost"
                }`}
              >
                {t("skills.all")}
              </button>

              {skillGroups.map((group) => {
                const selected = activeGroup === group.key;
                return (
                  <button
                    key={group.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveGroup(group.key)}
                    className={`rounded-full border px-[14px] py-[6px] text-[12.5px] font-medium uppercase backdrop-blur-sm transition-colors ${
                      selected
                        ? "border-frost/50 bg-outer text-frost"
                        : "border-frost/14 bg-charcoal/75 text-frost/75 hover:border-frost/35 hover:text-frost"
                    }`}
                  >
                    {t(group.key)}
                  </button>
                );
              })}
            </div>
          </Cascade>

          <Cascade delay={80} className="mt-[22px]">
            <ul className="m-0 grid list-none grid-cols-2 gap-[10px] p-0 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
              {visibleIcons.map((icon) => (
                <li
                  key={icon.alt}
                  className="ip-surface-dark flex items-center gap-[10px] rounded-[6px] px-[12px] py-[10px] text-[13px] text-frost transition-all duration-200 hover:-translate-y-[1px] hover:border-frost/40 hover:bg-outer/75"
                >
                  <SkillLogo icon={icon} size={26} />
                  <span className="truncate">{icon.alt}</span>
                </li>
              ))}
            </ul>
          </Cascade>
        </div>
      </div>
    </section>
  );
}
