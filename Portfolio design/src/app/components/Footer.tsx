import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer
        id="footer"
        className="relative overflow-hidden border-t border-frost/12 bg-arsenic py-[40px] text-center"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[90px] left-1/2 h-[200px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.18)_0%,transparent_74%)] blur-[44px]"
        />
        <div aria-hidden className="ip-grain pointer-events-none absolute inset-0" />
        <span aria-hidden className="pointer-events-none absolute top-[16px] left-[20px] size-[3px] bg-frost/40" />
        <span aria-hidden className="pointer-events-none absolute top-[16px] right-[20px] size-[3px] bg-frost/40" />

        <div className="relative z-10 mx-auto max-w-[1140px] px-[24px]">
          <p className="text-[14px] text-frost/80">
            © {new Date().getFullYear()}{" "}
            <strong className="px-[4px] font-heading font-bold text-frost">
              Pablo dos Santos Basilio
            </strong>{" "}
            <span>— {t("footer.copyright")}</span>
          </p>
          <p className="mt-[6px] text-[12.5px] text-frost/65">{t("footer.made")}</p>
        </div>
      </footer>

      {/* Botão flutuante .scroll-top do iPortfolio */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t("footer.top")}
        title={t("footer.top")}
        className={`fixed right-[16px] bottom-[16px] z-40 flex size-[44px] items-center justify-center rounded-full border border-frost/40 bg-outer text-frost shadow-lg transition-all duration-300 hover:bg-frost hover:text-charcoal ${
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-[12px] opacity-0"
        }`}
      >
        <ArrowUp className="size-[20px]" aria-hidden />
      </button>
    </>
  );
}
