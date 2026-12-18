import type { ReactNode } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Cascade } from "./Cascade";
import { SectionBackdrop } from "./SectionBackdrop";
import {
  CONTACT_EMAIL,
  LiveDot,
  PHONE_DISPLAY,
  SectionTitle,
  careerLength,
} from "./pf";

function TimelineBlock({
  title,
  period,
  subtitle,
  live,
  isLast = false,
  children,
}: {
  title: string;
  period?: string;
  subtitle?: string;
  live?: boolean;
  isLast?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative border-l-[2px] border-frost/45 pl-[22px] ${
        isLast ? "pb-0" : "pb-[26px]"
      }`}
    >
      {/* Nó circular vazado no topo esquerdo */}
      <span
        aria-hidden
        className="absolute top-0 -left-[9px] size-[16px] rounded-full border-[2px] border-frost/80 bg-charcoal"
      />

      <h4 className="-mt-[3px] font-heading text-[16.5px] leading-snug font-bold tracking-[0.02em] text-frost uppercase">
        {title}
      </h4>

      {period ? (
        <div className="mt-[9px]">
          <span className="inline-flex items-center gap-[8px] border border-frost/25 bg-outer/90 px-[13px] py-[4px] font-mono text-[12.5px] font-medium text-frost">
            {live ? <LiveDot size={7} /> : null}
            <span>{period}</span>
          </span>
        </div>
      ) : null}

      {subtitle ? (
        <p className="mt-[10px] text-[14.5px] leading-snug text-frost/80 italic">{subtitle}</p>
      ) : null}

      <div className="mt-[10px] text-[14.5px] leading-[1.68] text-frost/75">{children}</div>
    </div>
  );
}

export function Experience() {
  const { t } = useLanguage();
  const total = careerLength();

  const jobs = [
    {
      id: "mutua",
      role: t("exp.mutua.role"),
      period: t("exp.mutua.period"),
      company: t("exp.mutua"),
      live: true,
      bullets: [t("exp.mutua.b1"), t("exp.mutua.b2")],
    },
    {
      id: "nuuma",
      role: t("exp.nuuma.role"),
      period: t("exp.nuuma.period"),
      company: t("exp.nuuma"),
      bullets: [t("exp.nuuma.b1"), t("exp.nuuma.b2")],
    },
    {
      id: "mjsp",
      role: t("exp.mjspdev.role"),
      period: t("exp.mjspdev.period"),
      company: t("exp.mjspdev"),
      bullets: [t("exp.mjspdev.b1"), t("exp.mjspdev.b2"), t("exp.mjspdev.b3")],
    },
    {
      id: "startup",
      role: t("exp.startup.role"),
      period: t("exp.startup.period"),
      company: t("exp.startup"),
      bullets: [t("exp.startup.b1")],
    },
    {
      id: "bravus",
      role: t("exp.bravus.role"),
      period: t("exp.bravus.period"),
      company: t("exp.bravus"),
      bullets: [t("exp.bravus.b1")],
    },
  ];

  return (
    <section
      id="experience"
      className="relative scroll-mt-[24px] overflow-hidden border-t border-frost/10 bg-charcoal py-[72px] lg:py-[88px]"
    >
      <SectionBackdrop variant="sculpted-mist" index="03" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[48px]">
        <SectionTitle
          index="03"
          title={t("resume.title")}
          description={t("resume.description")}
          aside={
            <span className="inline-flex items-center gap-[9px] rounded-full border border-frost/25 bg-outer/85 px-[16px] py-[7px] text-[13px] font-medium text-frost backdrop-blur-sm">
              <LiveDot size={7} />
              <span>
                {total.years} {t("experience.years")} {t("experience.and")} {total.months}{" "}
                {t("experience.months")} {t("resume.total")}
              </span>
            </span>
          }
        />

        <div className="grid gap-[28px] lg:grid-cols-2 lg:gap-[32px]">
          {/* Coluna Esquerda: Resumo + Formação Acadêmica + Certificações */}
          <Cascade>
            <div className="ip-surface h-full p-[24px] sm:p-[30px]">
              <h3 className="mb-[20px] font-heading text-[22px] font-bold text-frost sm:text-[24px]">
                {t("resume.summaryTitle")}
              </h3>
              <TimelineBlock title="Pablo dos Santos Basilio" isLast>
                <p className="italic">{t("resume.summaryText")}</p>
                <ul className="m-0 mt-[10px] list-disc space-y-[5px] pl-[18px]">
                  <li>{t("location")}</li>
                  <li>{PHONE_DISPLAY}</li>
                  <li>{CONTACT_EMAIL}</li>
                </ul>
              </TimelineBlock>

              <h3 className="mt-[34px] mb-[20px] font-heading text-[22px] font-bold text-frost sm:text-[24px]">
                {t("resume.educationTitle")}
              </h3>
              <TimelineBlock
                title={t("education.degree")}
                period={t("education.period")}
                subtitle={t("education.institution")}
              >
                <p>{t("education.desc")}</p>
              </TimelineBlock>
              <TimelineBlock
                title={t("education.ifb.degree")}
                period={t("education.ifb.period")}
                subtitle={t("education.ifb.institution")}
                isLast
              >
                <p>{t("education.ifb.desc")}</p>
              </TimelineBlock>

              <h3 className="mt-[34px] mb-[20px] font-heading text-[22px] font-bold text-frost sm:text-[24px]">
                {t("resume.certsTitle")}
              </h3>
              <TimelineBlock
                title={t("certs.google")}
                subtitle={t("certs.google.org")}
              >
                <p>{t("certs.google.desc")}</p>
              </TimelineBlock>
              <TimelineBlock
                title={t("certs.itil")}
                period={t("certs.itil.period")}
                subtitle={t("certs.itil.org")}
              >
                <p>{t("certs.itil.desc")}</p>
              </TimelineBlock>
              <TimelineBlock
                title={t("certs.apex")}
                period={t("certs.apex.period")}
                subtitle={t("certs.apex.org")}
                isLast
              >
                <p>{t("certs.apex.desc")}</p>
              </TimelineBlock>
            </div>
          </Cascade>

          {/* Coluna Direita: Experiência Profissional */}
          <Cascade delay={100}>
            <div className="ip-surface h-full p-[24px] sm:p-[30px]">
              <h3 className="mb-[20px] font-heading text-[22px] font-bold text-frost sm:text-[24px]">
                {t("resume.workTitle")}
              </h3>
              {jobs.map((job, idx) => (
                <TimelineBlock
                  key={job.id}
                  title={job.role}
                  period={job.period}
                  subtitle={job.company}
                  live={job.live}
                  isLast={idx === jobs.length - 1}
                >
                  <ul className="m-0 list-disc space-y-[7px] pl-[18px]">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </TimelineBlock>
              ))}
            </div>
          </Cascade>
        </div>
      </div>
    </section>
  );
}
