import { FormEvent, useState } from "react";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { Cascade } from "./Cascade";
import { SectionBackdrop } from "./SectionBackdrop";
import { CONTACT_EMAIL, PHONE_DISPLAY, SectionTitle } from "./pf";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClass =
  "block w-full rounded-none border border-frost/18 bg-charcoal/85 px-[15px] py-[11px] text-[14.5px] text-frost placeholder:text-silver/55 outline-none transition-colors duration-200 focus:border-frost/65";

export function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subjectInput, setSubjectInput] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "invalid" | "sending" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subjectInput.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");

    const finalSubject = trimmedSubject
      ? `${trimmedSubject} — ${trimmedName}`
      : `Portfólio — ${trimmedName}`;
    const subject = encodeURIComponent(finalSubject);
    const body = encodeURIComponent(
      `Nome: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  const feedback =
    status === "error"
      ? t("contact.required")
      : status === "invalid"
        ? t("contact.invalidEmail")
        : status === "sending"
          ? t("contact.sending")
          : status === "sent"
            ? t("contact.sent")
            : null;

  return (
    <section
      id="contact"
      className="relative scroll-mt-[24px] overflow-hidden border-t border-frost/10 bg-charcoal py-[72px] lg:py-[88px]"
    >
      <SectionBackdrop variant="diagonal-wash" index="06" />

      <div className="relative z-10 mx-auto max-w-[1140px] px-[24px] sm:px-[40px] lg:px-[48px]">
        <SectionTitle index="06" title={t("contact.title")} description={t("contact.description")} />

        <div className="grid items-stretch gap-[28px] lg:grid-cols-12">
          {/* Coluna Esquerda (.info-wrap do iPortfolio sobre superfície fosca) */}
          <Cascade className="lg:col-span-5">
            <div className="ip-surface flex h-full flex-col justify-between p-[22px] sm:p-[30px]">
              <div className="flex flex-col gap-[26px]">
                <div className="group flex items-start gap-[15px]">
                  <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full border border-frost/30 bg-outer text-frost transition-colors duration-250 group-hover:bg-frost group-hover:text-charcoal">
                    <MapPin className="size-[19px]" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-heading text-[17px] font-bold text-frost">
                      {t("contact.addressTitle")}
                    </h3>
                    <p className="mt-[3px] text-[14px] text-frost/75">{t("location")}</p>
                  </div>
                </div>

                <a
                  href="https://wa.link/kzfif6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-[15px]"
                >
                  <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full border border-frost/30 bg-outer text-frost transition-colors duration-250 group-hover:bg-frost group-hover:text-charcoal">
                    <Phone className="size-[19px]" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-heading text-[17px] font-bold text-frost">
                      {t("contact.phoneTitle")}
                    </h3>
                    <p className="mt-[3px] text-[14px] text-frost/75 transition-colors group-hover:text-frost">
                      {PHONE_DISPLAY}
                    </p>
                  </div>
                </a>

                <a href={`mailto:${CONTACT_EMAIL}`} className="group flex items-start gap-[15px]">
                  <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full border border-frost/30 bg-outer text-frost transition-colors duration-250 group-hover:bg-frost group-hover:text-charcoal">
                    <Mail className="size-[19px]" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-[17px] font-bold text-frost">
                      {t("contact.emailTitle")}
                    </h3>
                    <p className="mt-[3px] break-all text-[14px] text-frost/75 transition-colors group-hover:text-frost">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>

                <div className="group flex items-start gap-[15px]">
                  <span className="flex size-[44px] shrink-0 items-center justify-center rounded-full border border-frost/30 bg-outer text-frost transition-colors duration-250 group-hover:bg-frost group-hover:text-charcoal">
                    <Linkedin className="size-[19px]" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-[17px] font-bold text-frost">
                      {t("contact.profilesTitle")}
                    </h3>
                    <p className="mt-[3px] flex flex-wrap gap-x-[10px] gap-y-[2px] text-[14px] text-frost/75">
                      <a
                        href="https://www.linkedin.com/in/psbasilio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-frost/35 underline-offset-3 hover:text-frost"
                      >
                        LinkedIn
                      </a>
                      <span aria-hidden>·</span>
                      <a
                        href="https://github.com/Boyyypablo"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-frost/35 underline-offset-3 hover:text-frost"
                      >
                        GitHub
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Mapa de Brasília estilizado em tons monocromáticos grafite */}
              <div className="mt-[28px] overflow-hidden border border-frost/15 bg-charcoal">
                <iframe
                  title="Brasília, DF"
                  src="https://maps.google.com/maps?q=Brasilia%2C%20DF%2C%20Brasil&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[220px] w-full border-0 opacity-80 contrast-90 grayscale invert-[0.88] hue-rotate-180"
                />
              </div>
            </div>
          </Cascade>

          {/* Coluna Direita (.php-email-form sobre superfície fosca) */}
          <Cascade delay={90} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="ip-surface flex h-full flex-col justify-between p-[22px] sm:p-[30px]"
            >
              <div className="grid gap-[20px]">
                <div className="grid gap-[20px] sm:grid-cols-2">
                  <div>
                    <label htmlFor="ip-name" className="mb-[8px] block text-[14px] text-frost">
                      {t("contact.name")}
                    </label>
                    <input
                      id="ip-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (status !== "idle") setStatus("idle");
                      }}
                      placeholder={t("contact.namePlaceholder")}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="ip-email" className="mb-[8px] block text-[14px] text-frost">
                      {t("contact.email")}
                    </label>
                    <input
                      id="ip-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status !== "idle") setStatus("idle");
                      }}
                      placeholder={t("contact.emailPlaceholder")}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ip-subject" className="mb-[8px] block text-[14px] text-frost">
                    {t("contact.subject")}
                  </label>
                  <input
                    id="ip-subject"
                    name="subject"
                    type="text"
                    value={subjectInput}
                    onChange={(e) => {
                      setSubjectInput(eventValue(e));
                      if (status !== "idle") setStatus("idle");
                    }}
                    placeholder={t("contact.subjectPlaceholder")}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label htmlFor="ip-message" className="mb-[8px] block text-[14px] text-frost">
                    {t("contact.message")}
                  </label>
                  <textarea
                    id="ip-message"
                    name="message"
                    rows={8}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (status !== "idle") setStatus("idle");
                    }}
                    placeholder={t("contact.messagePlaceholder")}
                    className={`${fieldClass} min-h-[195px] resize-y`}
                  />
                </div>
              </div>

              <div className="mt-[24px] flex flex-col items-center gap-[12px] text-center">
                {feedback ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`w-full border px-[14px] py-[10px] text-[13.5px] ${
                      status === "sent"
                        ? "border-frost/35 bg-outer/75 text-frost"
                        : "border-frost/25 bg-charcoal/85 text-silver"
                    }`}
                  >
                    {feedback}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full border border-frost/45 bg-outer px-[34px] py-[12px] font-heading text-[14.5px] font-semibold text-frost transition-colors duration-250 hover:bg-frost hover:text-charcoal disabled:cursor-wait disabled:opacity-65"
                >
                  {status === "sending" ? t("contact.sending") : t("contact.send")}
                </button>
              </div>
            </form>
          </Cascade>
        </div>
      </div>
    </section>
  );
}

function eventValue(e: { target: { value: string } }) {
  return e.target.value;
}
