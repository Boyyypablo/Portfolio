import { useEffect, useState } from "react";
import {
  FileText,
  House,
  Images,
  Layers,
  Mail,
  Menu,
  SlidersHorizontal,
  User,
  X,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { LanguageToggle } from "./LanguageToggle";
import { LiveDot, SOCIALS, scrollToId } from "./pf";

const PROFILE_IMAGE = "/figma/sidebar-photo.jpg";

export type NavId =
  | "inicio"
  | "sobre"
  | "skills"
  | "experience"
  | "projects"
  | "services"
  | "contact";

const NAV_ITEMS: { id: NavId; key: string; icon: typeof House }[] = [
  { id: "inicio", key: "nav.home", icon: House },
  { id: "sobre", key: "nav.about", icon: User },
  { id: "skills", key: "nav.skills", icon: SlidersHorizontal },
  { id: "experience", key: "nav.experience", icon: FileText },
  { id: "projects", key: "nav.portfolio", icon: Images },
  { id: "services", key: "nav.services", icon: Layers },
  { id: "contact", key: "nav.contact", icon: Mail },
];

function useActiveSection() {
  const [active, setActive] = useState<NavId>("inicio");

  useEffect(() => {
    let raf = 0;
    const updateActive = () => {
      raf = 0;
      const probeY = window.scrollY + window.innerHeight * 0.36;
      let current: NavId = "inicio";

      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return active;
}

export function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function handleNavigate(id: NavId) {
    setOpen(false);
    scrollToId(id);
  }

  return (
    <>
      {/* Botão flutuante circular no canto superior direito (< 1200px), padrão iPortfolio */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="ip-sidebar"
        aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
        className="fixed top-[15px] right-[15px] z-50 flex size-[42px] items-center justify-center rounded-full border border-silver/35 bg-outer text-frost shadow-lg transition-colors hover:bg-silver hover:text-charcoal min-[1200px]:hidden"
      >
        {open ? <X className="size-[20px]" aria-hidden /> : <Menu className="size-[20px]" aria-hidden />}
      </button>

      {/* Backdrop mobile */}
      <div
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-black/55 backdrop-blur-[1px] transition-opacity duration-300 min-[1200px]:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar lateral fixa de 300px (#header do iPortfolio) */}
      <header
        id="ip-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-40 flex w-[300px] flex-col overflow-y-auto border-r border-dimgray/30 bg-sidebar px-[18px] py-[22px] transition-transform duration-300 ease-in-out min-[1200px]:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Avatar circular com borda espessa estilo iPortfolio */}
        <div className="profile-img">
          <button
            type="button"
            onClick={() => handleNavigate("inicio")}
            className="mx-auto my-[10px] block size-[120px] overflow-hidden rounded-full border-[8px] border-arsenic bg-charcoal p-0"
          >
            <img
              src={PROFILE_IMAGE}
              alt={t("side.photo")}
              className="size-full origin-[50%_22%] scale-[1.12] object-cover object-[50%_12%]"
              decoding="async"
            />
          </button>
        </div>

        {/* Nome centralizado */}
        <button
          type="button"
          onClick={() => handleNavigate("inicio")}
          className="mb-[16px] block w-full bg-transparent p-0 text-center"
        >
          <span className="font-heading text-[24px] leading-tight font-bold text-frost">
            Pablo Basilio
          </span>
        </button>

        {/* Redes sociais circulares */}
        <div aria-label={t("hero.socials")} className="mb-[22px] flex items-center justify-center gap-[8px]">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="inline-flex size-[40px] items-center justify-center rounded-full border border-dimgray/35 bg-arsenic text-silver transition-all duration-250 hover:border-silver/50 hover:bg-outer hover:text-frost"
            >
              <Icon className="size-[17px]" aria-hidden />
            </a>
          ))}
        </div>

        {/* Menu vertical (.navmenu do iPortfolio) */}
        <nav aria-label="Principal" className="font-nav">
          <ul className="m-0 flex list-none flex-col gap-[2px] p-0 pb-[18px]">
            {NAV_ITEMS.map(({ id, key, icon: Icon }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group flex w-full items-center rounded-[8px] px-[12px] py-[13px] text-left text-[15.5px] transition-all duration-200 ${
                      isActive
                        ? "bg-outer/55 font-medium text-frost"
                        : "bg-transparent font-normal text-silver hover:bg-arsenic/55 hover:text-frost"
                    }`}
                  >
                    <Icon
                      aria-hidden
                      className={`mr-[12px] size-[19px] shrink-0 transition-colors duration-200 ${
                        isActive ? "text-frost" : "text-dimgray group-hover:text-silver"
                      }`}
                    />
                    <span>{t(key)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Rodapé da Sidebar: Status + Idioma PT/EN */}
        <div className="mt-auto flex items-center justify-between gap-[10px] border-t border-dimgray/25 pt-[16px]">
          <span className="inline-flex min-w-0 items-center gap-[8px] text-[12px] text-silver">
            <LiveDot size={7} />
            <span className="truncate">{t("side.available")}</span>
          </span>
          <LanguageToggle />
        </div>
      </header>
    </>
  );
}
