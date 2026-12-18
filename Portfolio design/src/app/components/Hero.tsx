import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { prefersReducedMotion } from "../hooks/motion";

const HERO_BG_IMAGE = "/figma/hero-bg.jpg";

function useTypewriter(words: string[]) {
  const [reduced] = useState(prefersReducedMotion);
  const [text, setText] = useState(reduced ? words[0] : "");
  const key = words.join("|");

  useEffect(() => {
    if (reduced) {
      setText(words[0]);
      return;
    }

    let index = 0;
    let length = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const word = words[index % words.length];
      if (!deleting) {
        length += 1;
        setText(word.slice(0, length));
        if (length >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1900);
          return;
        }
        timer = window.setTimeout(tick, 80);
      } else {
        length -= 1;
        setText(word.slice(0, length));
        if (length <= 0) {
          deleting = false;
          index += 1;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, 38);
      }
    };

    setText("");
    timer = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, reduced]);

  return text;
}

export function Hero() {
  const { t } = useLanguage();
  const typed = useTypewriter([
    t("hero.typed.1"),
    t("hero.typed.2"),
    t("hero.typed.3"),
    t("hero.typed.4"),
  ]);

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#222327] pt-[80px] pb-[110px] md:items-center md:py-[80px]"
    >
      {/* Fundo de estúdio contínuo com a foto cobrindo toda a Hero (sem cortar o rosto em telas 16:9) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 md:left-auto md:w-[70%] lg:w-[65%] xl:w-[62%]">
          <img
            src={HERO_BG_IMAGE}
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="size-full object-cover object-[50%_18%] md:[mask-image:linear-gradient(to_right,transparent_0%,black_28%)]"
          />
        </div>

        {/* Overlay escuro sutil padrão .hero:before do iPortfolio + fusão na base */}
        <div className="absolute inset-0 bg-charcoal/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent md:from-charcoal/85 md:via-transparent md:to-charcoal/25" />
        <div className="hidden md:block md:absolute md:inset-0 md:bg-gradient-to-r md:from-charcoal/90 md:via-charcoal/40 md:to-transparent" />
      </div>

      {/* Conteúdo principal alinhado à esquerda como no iPortfolio */}
      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[56px]">
        <h1 className="font-heading text-[38px] leading-[1.12] font-bold tracking-[-0.01em] text-frost drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-[52px] lg:text-[64px]">
          {t("hero.name")}
        </h1>

        <p className="mt-[10px] text-[20px] font-normal text-frost drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-[26px]">
          <span>{t("hero.im")} </span>
          <span className="border-b-[2.5px] border-silver pb-[3px] tracking-[0.03em] text-frost">
            {typed}
          </span>
          <span aria-hidden className="ip-typed-cursor ml-[3px] inline-block font-light text-silver">
            |
          </span>
        </p>
      </div>
    </section>
  );
}
