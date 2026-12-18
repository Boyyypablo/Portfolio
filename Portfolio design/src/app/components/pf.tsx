import type { ReactNode } from "react";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Cascade } from "./Cascade";

export const CONTACT_EMAIL = "ps.basilio@outlook.com";
export const PHONE_DISPLAY = "+55 (61) 99680-8636";
export const PHONE_HREF = "tel:+5561996808636";

/** Primeiro emprego na área (Bravus, março de 2023). */
export const CAREER_START = { year: 2023, month: 2 };

export function yearsSinceStart() {
  const now = new Date();
  let years = now.getFullYear() - CAREER_START.year;
  if (now.getMonth() < CAREER_START.month) years -= 1;
  return Math.max(1, years);
}

export function careerLength() {
  const now = new Date();
  const months = Math.max(1, (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() - CAREER_START.month));
  return { years: Math.floor(months / 12), months: months % 12 };
}

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Boyyypablo", display: "github.com/Boyyypablo", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/psbasilio", display: "linkedin.com/in/psbasilio", icon: Linkedin },
  { label: "WhatsApp", href: "https://wa.link/kzfif6", display: PHONE_DISPLAY, icon: MessageCircle },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}`, display: CONTACT_EMAIL, icon: Mail },
] as const;

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/**
 * Título padrão de seção do iPortfolio (.section-title):
 * h2 (32px Raleway Bold) + traço inferior de 50x3px + parágrafo descritivo.
 */
export function SectionTitle({
  title,
  description,
  index,
  aside,
}: {
  title: string;
  description?: string;
  index?: string;
  aside?: ReactNode;
}) {
  return (
    <Cascade className="pb-[44px] md:pb-[52px]">
      {index ? (
        <span className="mb-[8px] inline-flex items-center gap-[8px] font-mono text-[11px] tracking-[0.22em] text-frost/60 uppercase">
          <span aria-hidden className="inline-block h-px w-[18px] bg-silver/60" />
          <span>// {index}</span>
        </span>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-[16px]">
        <h2 className="relative pb-[18px] font-heading text-[30px] leading-tight font-bold text-frost md:text-[34px]">
          {title}
          <span aria-hidden className="absolute bottom-0 left-0 block h-[3px] w-[52px] bg-frost/85" />
          <span aria-hidden className="absolute bottom-0 left-[52px] block h-[3px] w-[28px] bg-outer" />
        </h2>
        {aside}
      </div>
      {description ? (
        <p className="mt-[18px] max-w-[78ch] text-[15.5px] leading-[1.7] text-frost/75">{description}</p>
      ) : null}
    </Cascade>
  );
}

/** Ponto discreto pulsando (cargo atual / disponível). */
export function LiveDot({ size = 8 }: { size?: number }) {
  return (
    <span aria-hidden className="relative flex shrink-0" style={{ width: size, height: size }}>
      <span className="pf-ping absolute inset-0 rounded-full bg-silver" />
      <span className="relative size-full rounded-full bg-silver" />
    </span>
  );
}
