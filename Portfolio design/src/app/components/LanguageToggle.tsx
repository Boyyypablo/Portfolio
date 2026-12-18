import { useLanguage } from "../context/LanguageContext";

const OPTIONS = ["pt", "en"] as const;

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className="inline-flex items-center rounded-full border border-dimgray/45 bg-charcoal p-[3px] text-[12px] font-medium"
    >
      {OPTIONS.map((option) => {
        const isActive = language === option;
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={isActive}
            onClick={() => setLanguage(option)}
            className={`rounded-full px-[11px] py-[4px] tracking-[0.06em] uppercase transition-colors duration-200 ${
              isActive ? "bg-outer font-semibold text-frost" : "bg-transparent text-silver hover:text-frost"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
