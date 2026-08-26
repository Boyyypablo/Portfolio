import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes } from "react";

type CascadeProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function Cascade({ className = "", delay = 0, style, children, ...props }: CascadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const reveal = () => setShown(true);

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    // Revela cedo: cards altos + threshold alto deixavam o bloco “invisível”
    // (opacity 0) e imagens lazy pareciam quebradas.
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight + 120) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        reveal();
        observer.disconnect();
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" },
    );

    observer.observe(el);

    // Rede de segurança: nunca deixa a seção oculta para sempre
    const failsafe = window.setTimeout(() => {
      reveal();
      observer.disconnect();
    }, 2500);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`cascade${shown ? " is-in" : ""}${className ? ` ${className}` : ""}`}
      style={{ ...style, "--cascade-delay": `${delay}ms` } as CSSProperties}
      {...props}
    >
      {children}
    </div>
  );
}
