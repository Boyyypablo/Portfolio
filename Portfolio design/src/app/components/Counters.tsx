import { useEffect, useRef, useState } from "react";
import { Award, Briefcase, Cpu, FolderKanban } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { projects } from "../data/projects";
import { skillCount } from "../data/skills";
import { prefersReducedMotion } from "../hooks/motion";
import { Cascade } from "./Cascade";

import { yearsSinceStart } from "./pf";

const CERT_COUNT = 2;

function AnimatedCount({ target, active }: { target: number; active: boolean }) {
  const [value, setValue] = useState(prefersReducedMotion() ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 850;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return <>{value}</>;
}

export function Counters() {
  const { t } = useLanguage();
  const [active, setActive] = useState(prefersReducedMotion);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (active) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  const stats = [
    {
      icon: Briefcase,
      value: yearsSinceStart(),
      plus: true,
      title: t("stats.years.title"),
      sub: t("stats.years.sub"),
    },
    {
      icon: Cpu,
      value: skillCount,
      plus: false,
      title: t("stats.tech.title"),
      sub: t("stats.tech.sub"),
    },
    {
      icon: FolderKanban,
      value: projects.length,
      plus: false,
      title: t("stats.projects.title"),
      sub: t("stats.projects.sub"),
    },
    {
      icon: Award,
      value: CERT_COUNT,
      plus: false,
      title: t("stats.certs.title"),
      sub: t("stats.certs.sub"),
    },
  ];

  return (
    <section ref={ref} id="stats" className="relative overflow-hidden bg-charcoal pt-[8px] pb-[76px]">
      {/* Clarão difuso central + grão analógico */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[80px] left-1/2 h-[280px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.16)_0%,transparent_72%)] blur-[54px]"
      />
      <div aria-hidden className="ip-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[48px]">
        <div className="grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Cascade key={item.title} delay={idx * 80}>
                <div className="ip-surface flex h-full items-start gap-[16px] p-[24px] transition-all duration-300 hover:-translate-y-[2px] hover:border-frost/30">
                  <Icon className="mt-[2px] size-[38px] shrink-0 text-frost/85" strokeWidth={1.6} aria-hidden />
                  <div>
                    <span className="block font-heading text-[40px] leading-none font-bold text-frost tabular-nums">
                      <AnimatedCount target={item.value} active={active} />
                      {item.plus ? "+" : ""}
                    </span>
                    <p className="mt-[10px] font-heading text-[13.5px] leading-snug">
                      <strong className="block font-semibold text-frost">{item.title}</strong>
                      <span className="mt-[2px] block font-body text-[12.5px] text-frost/70">{item.sub}</span>
                    </p>
                  </div>
                </div>
              </Cascade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
