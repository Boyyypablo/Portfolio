import {
  BarChart3,
  Bot,
  Code2,
  Database,
  Layout,
  Server,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Cascade } from "./Cascade";
import { SectionBackdrop } from "./SectionBackdrop";
import { SectionTitle, scrollToId } from "./pf";

const SERVICE_ITEMS = [
  { id: "s1", icon: Layout, titleKey: "services.1.title", descKey: "services.1.desc" },
  { id: "s2", icon: Code2, titleKey: "services.2.title", descKey: "services.2.desc" },
  { id: "s3", icon: Server, titleKey: "services.3.title", descKey: "services.3.desc" },
  { id: "s4", icon: BarChart3, titleKey: "services.4.title", descKey: "services.4.desc" },
  { id: "s5", icon: Database, titleKey: "services.5.title", descKey: "services.5.desc" },
  { id: "s6", icon: Bot, titleKey: "services.6.title", descKey: "services.6.desc" },
] as const;

export function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="relative scroll-mt-[24px] overflow-hidden border-t border-frost/15 bg-[#25282c] py-[76px] lg:py-[92px]"
    >
      <SectionBackdrop variant="chiaroscuro-shadow" index="05" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[48px]">
        <div className="[&_h2]:drop-shadow-[0_2px_10px_rgba(0,0,0,0.38)] [&_p]:text-frost/90 [&_p]:drop-shadow-[0_1px_8px_rgba(0,0,0,0.42)]">
          <SectionTitle index="05" title={t("services.title")} description={t("services.description")} />
        </div>

        <div className="grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ITEMS.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Cascade key={service.id} delay={idx * 70}>
                <div className="group flex h-full items-start gap-[18px] border border-frost/18 bg-[#23262a]/82 p-[24px] shadow-[inset_0_1px_0_rgba(238,241,241,0.16),0_18px_38px_rgba(0,0,0,0.32)] backdrop-blur-md transition-all duration-300 hover:-translate-y-[3px] hover:border-frost/40 hover:bg-[#23262a]/92">
                  <button
                    type="button"
                    onClick={() => scrollToId("contact")}
                    aria-label={t(service.titleKey)}
                    className="flex size-[52px] shrink-0 items-center justify-center rounded-full border border-frost/35 bg-outer text-frost transition-all duration-300 group-hover:border-frost group-hover:bg-frost group-hover:text-charcoal"
                  >
                    <Icon className="size-[22px]" aria-hidden />
                  </button>

                  <div>
                    <h3 className="font-heading text-[17.5px] leading-snug font-bold text-frost transition-colors duration-200 group-hover:text-silver">
                      <button
                        type="button"
                        onClick={() => scrollToId("contact")}
                        className="bg-transparent p-0 text-left text-inherit"
                      >
                        {t(service.titleKey)}
                      </button>
                    </h3>
                    <p className="mt-[10px] text-[14px] leading-[1.7] text-frost/80">
                      {t(service.descKey)}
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
