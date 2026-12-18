import { ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Cascade } from "./Cascade";
import { SectionBackdrop } from "./SectionBackdrop";
import {
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  SectionTitle,
  careerLength,
} from "./pf";

const PROFILE_IMAGE = "/figma/about-photo.jpg";

export function About() {
  const { t } = useLanguage();
  const total = careerLength();
  const expValue = `${total.years} ${t("experience.years")} ${t("experience.and")} ${total.months} ${t("experience.months")}`;

  const leftDetails = [
    { label: t("about.label.name"), value: "Pablo dos Santos Basilio" },
    { label: t("about.label.degree"), value: t("about.value.degree") },
    { label: t("about.label.phone"), value: PHONE_DISPLAY },
    { label: t("about.label.city"), value: t("location") },
  ];

  const rightDetails = [
    { label: t("about.label.experience"), value: expValue },
    { label: t("about.label.email"), value: CONTACT_EMAIL },
    { label: t("about.label.languages"), value: t("about.value.languages") },
    { label: t("about.label.freelance"), value: t("about.value.freelance") },
  ];

  return (
    <section
      id="sobre"
      className="relative scroll-mt-[24px] overflow-hidden border-t border-frost/10 bg-charcoal py-[72px] lg:py-[88px]"
    >
      <SectionBackdrop variant="diagonal-wash" index="01" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[48px]">
        <SectionTitle index="01" title={t("about.title")} description={t("about.intro")} />

        <div className="grid items-start gap-[32px] lg:grid-cols-12">
          {/* Foto lateral em moldura fosca iluminada */}
          <Cascade className="lg:col-span-4">
            <div className="ip-surface mx-auto max-w-[360px] overflow-hidden p-[8px] lg:max-w-none">
              <img
                src={PROFILE_IMAGE}
                alt={t("side.photo")}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-[50%_14%]"
              />
            </div>
          </Cascade>

          {/* Conteúdo biográfico + lista em 2 colunas em painel translúcido */}
          <Cascade delay={90} className="lg:col-span-8">
            <h3 className="font-heading text-[22px] leading-snug font-bold text-frost sm:text-[25px]">
              {t("about.roleHeading")}
            </h3>

            <p className="mt-[12px] text-[15.5px] leading-[1.7] text-frost/75 italic">
              {t("about.italic")}
            </p>

            <div className="ip-surface mt-[22px] grid gap-x-[24px] gap-y-[14px] p-[20px] sm:grid-cols-2 sm:p-[24px]">
              <ul className="m-0 flex list-none flex-col gap-[14px] p-0">
                {leftDetails.map((item) => (
                  <li key={item.label} className="flex items-start gap-[8px] text-[14.5px] leading-snug">
                    <ChevronRight className="mt-[2px] size-[17px] shrink-0 text-frost/80" aria-hidden />
                    <span>
                      <strong className="mr-[6px] font-semibold text-frost">{item.label}</strong>
                      <span className="text-frost/75">{item.value}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <ul className="m-0 flex list-none flex-col gap-[14px] p-0">
                {rightDetails.map((item) => (
                  <li key={item.label} className="flex items-start gap-[8px] text-[14.5px] leading-snug">
                    <ChevronRight className="mt-[2px] size-[17px] shrink-0 text-frost/80" aria-hidden />
                    <span className="min-w-0 break-words">
                      <strong className="mr-[6px] font-semibold text-frost">{item.label}</strong>
                      <span className="text-frost/75">{item.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-[24px] text-[15.5px] leading-[1.75] text-frost/75">
              {t("about.p2")}
            </p>
          </Cascade>
        </div>
      </div>
    </section>
  );
}
