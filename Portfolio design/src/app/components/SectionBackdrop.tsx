import { useId } from "react";

/**
 * Fundos atmosféricos monocromáticos inspirados nos pôsteres editoriais:
 * - feixes suaves e esferas difusas de luz prateada/clara
 * - tríade de arcos orbitais iluminados no topo com névoa difusa
 * - marcas de registro quadradas nos cantos/laterais, retícula central e grão analógico
 */

export type BackdropVariant =
  | "diagonal-wash"
  | "orbital-arcs"
  | "sculpted-mist"
  | "eclipse-rings"
  | "chiaroscuro-shadow";

export function SectionBackdrop({
  variant,
  index,
}: {
  variant: BackdropVariant;
  index?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const arcRimId = `ip-arc-rim-${uid}`;
  const arcGlowId = `ip-arc-glow-${uid}`;
  const eclipseStrokeId = `ip-eclipse-stroke-${uid}`;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Variante 1: Feixe diagonal claro no topo-esquerdo + esfera luminosa difusa à direita (Img 1) */}
      {variant === "diagonal-wash" ? (
        <>
          <div className="absolute -top-[140px] -left-[150px] h-[560px] w-[650px] -rotate-[24deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.28)_0%,rgba(165,171,172,0.13)_42%,transparent_74%)] blur-[56px]" />
          <div className="absolute -right-[130px] bottom-[2%] size-[480px] rounded-full bg-[radial-gradient(circle,rgba(238,241,241,0.24)_0%,rgba(165,171,172,0.1)_46%,transparent_72%)] blur-[52px]" />
          <div className="absolute inset-y-[28px] left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-silver/25 via-silver/[0.05] to-silver/20 lg:block" />
        </>
      ) : null}

      {/* Variante 2: Tríade de arcos iluminados no topo + névoa difusa + retícula central (Imgs 3 e 4) */}
      {variant === "orbital-arcs" ? (
        <>
          <div className="absolute -top-[80px] left-1/2 h-[340px] w-[880px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.18)_0%,rgba(165,171,172,0.07)_50%,transparent_76%)] blur-[48px]" />

          <svg
            viewBox="0 0 1200 560"
            fill="none"
            preserveAspectRatio="xMidYMin slice"
            className="absolute inset-x-0 top-[14px] mx-auto h-[460px] w-full max-w-[1320px] opacity-95"
          >
            <defs>
              <linearGradient id={arcRimId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EEF1F1" stopOpacity="0.52" />
                <stop offset="34%" stopColor="#A5ABAC" stopOpacity="0.18" />
                <stop offset="72%" stopColor="#A5ABAC" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#A5ABAC" stopOpacity="0" />
              </linearGradient>
              <filter id={arcGlowId} x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>

            <g filter={`url(#${arcGlowId})`} opacity="0.7">
              <circle cx="330" cy="250" r="215" stroke={`url(#${arcRimId})`} strokeWidth="4.5" />
              <circle cx="600" cy="250" r="215" stroke={`url(#${arcRimId})`} strokeWidth="4.5" />
              <circle cx="870" cy="250" r="215" stroke={`url(#${arcRimId})`} strokeWidth="4.5" />
            </g>

            <circle cx="330" cy="250" r="215" stroke={`url(#${arcRimId})`} strokeWidth="1.5" />
            <circle cx="600" cy="250" r="215" stroke={`url(#${arcRimId})`} strokeWidth="1.5" />
            <circle cx="870" cy="250" r="215" stroke={`url(#${arcRimId})`} strokeWidth="1.5" />
          </svg>

          <div className="absolute top-[185px] left-[5%] h-[200px] w-[45%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.18)_0%,rgba(165,171,172,0.07)_54%,transparent_78%)] blur-[44px]" />
          <div className="absolute top-[205px] right-[5%] h-[220px] w-[46%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.19)_0%,rgba(165,171,172,0.08)_52%,transparent_78%)] blur-[48px]" />

          {/* Retícula de precisão (+) */}
          <div className="absolute top-[248px] left-1/2 hidden -translate-x-1/2 -translate-y-1/2 opacity-50 md:block">
            <div className="relative size-[38px]">
              <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-silver" />
              <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-silver" />
              <span className="absolute top-0 left-1/2 h-px w-[6px] -translate-x-1/2 bg-frost" />
              <span className="absolute bottom-0 left-1/2 h-px w-[6px] -translate-x-1/2 bg-frost" />
              <span className="absolute top-1/2 left-0 h-[6px] w-px -translate-y-1/2 bg-frost" />
              <span className="absolute top-1/2 right-0 h-[6px] w-px -translate-y-1/2 bg-frost" />
            </div>
          </div>
        </>
      ) : null}

      {/* Variante 3: Escultura de luz lateral dupla com vale escuro central (Img 2) */}
      {variant === "sculpted-mist" ? (
        <>
          <div className="absolute top-[2%] -left-[150px] h-[650px] w-[500px] rotate-[14deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.24)_0%,rgba(165,171,172,0.11)_46%,transparent_74%)] blur-[60px]" />
          <div className="absolute top-[16%] -right-[130px] h-[580px] w-[480px] -rotate-[18deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,241,241,0.26)_0%,rgba(165,171,172,0.11)_45%,transparent_74%)] blur-[58px]" />
          <div className="absolute bottom-[-120px] left-[24%] h-[320px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(165,171,172,0.16)_0%,transparent_72%)] blur-[56px]" />
        </>
      ) : null}

      {/* Variante 4: Eclipse híbrido — arcos duplos iluminados + clarão lateral difuso */}
      {variant === "eclipse-rings" ? (
        <>
          <div className="absolute -top-[120px] right-[-90px] size-[520px] rounded-full bg-[radial-gradient(circle,rgba(238,241,241,0.24)_0%,rgba(165,171,172,0.1)_46%,transparent_74%)] blur-[54px]" />
          <div className="absolute bottom-[-130px] -left-[100px] size-[480px] rounded-full bg-[radial-gradient(circle,rgba(238,241,241,0.2)_0%,rgba(165,171,172,0.08)_46%,transparent_72%)] blur-[54px]" />

          <svg
            viewBox="0 0 1200 440"
            fill="none"
            preserveAspectRatio="xMidYMin slice"
            className="absolute inset-x-0 top-[20px] mx-auto h-[380px] w-full max-w-[1260px] opacity-90"
          >
            <defs>
              <linearGradient id={eclipseStrokeId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EEF1F1" stopOpacity="0.4" />
                <stop offset="45%" stopColor="#A5ABAC" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#A5ABAC" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle cx="455" cy="225" r="200" stroke={`url(#${eclipseStrokeId})`} strokeWidth="1.4" />
            <circle cx="745" cy="225" r="200" stroke={`url(#${eclipseStrokeId})`} strokeWidth="1.4" />
          </svg>
        </>
      ) : null}

      {/* Variante 5: Chiaroscuro (campo prateado claro esculpido por duas sombras orgânicas profundas + eixo central) */}
      {variant === "chiaroscuro-shadow" ? (
        <>
          {/* Base clara prateada difusa cobrindo o fundo como papel/cimento iluminado */}
          <div className="absolute inset-0 bg-[linear-gradient(132deg,#7a8082_0%,#8e9495_36%,#6e7475_62%,#a3a9aa_100%)] opacity-[0.58]" />

          {/* Brilho extra na diagonal inferior-direita e lateral esquerda */}
          <div className="absolute -bottom-[80px] -right-[80px] h-[540px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(238,241,241,0.42)_0%,rgba(165,171,172,0.18)_48%,transparent_75%)] blur-[44px]" />
          <div className="absolute -top-[60px] -left-[90px] h-[460px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(220,225,226,0.32)_0%,transparent_72%)] blur-[40px]" />

          {/* Sombra orgânica 1: monólito inclinado descendo do topo-centro/direita */}
          <div className="absolute -top-[14%] right-[4%] left-[27%] h-[68%] -rotate-[11deg] rounded-b-[260px] bg-[radial-gradient(ellipse_at_50%_40%,#181a1d_0%,#1f2226_62%,rgba(31,34,38,0.82)_82%,transparent_100%)] blur-[26px]" />

          {/* Sombra orgânica 2: domo arredondado subindo da base-esquerda/centro */}
          <div className="absolute -bottom-[24%] left-[5%] h-[58%] w-[64%] -rotate-[6deg] rounded-t-full bg-[radial-gradient(ellipse_at_50%_68%,#17191c_0%,#202327_64%,rgba(32,35,39,0.78)_84%,transparent_100%)] blur-[26px]" />

          {/* Vinheta suave superior/inferior para transição limpa com as seções vizinhas */}
          <div className="absolute inset-x-0 top-0 h-[64px] bg-gradient-to-b from-charcoal/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[64px] bg-gradient-to-t from-charcoal/55 to-transparent" />

          {/* Eixo vertical central segmentado do pôster */}
          <span className="absolute top-[42px] left-1/2 hidden h-[84px] w-px -translate-x-1/2 bg-frost/25 md:block" />
          <span className="absolute top-1/2 left-1/2 hidden h-[64px] w-px -translate-x-1/2 -translate-y-1/2 bg-frost/20 md:block" />
          <span className="absolute bottom-[42px] left-1/2 hidden h-[72px] w-px -translate-x-1/2 bg-frost/25 md:block" />

          {/* Pontos médios laterais e base-centro da grade 3x3 de registro */}
          <span className="absolute top-1/2 left-[20px] size-[4px] -translate-y-1/2 bg-frost/55" />
          <span className="absolute top-1/2 right-[20px] size-[4px] -translate-y-1/2 bg-frost/55" />
          <span className="absolute bottom-[20px] left-1/2 hidden size-[4px] -translate-x-1/2 bg-frost/50 sm:block" />
        </>
      ) : null}

      {/* Textura analógica de grão fino */}
      <div className="ip-grain absolute inset-0" />

      {/* Marcas editoriais de registro quadradas (4x4px) nos cantos e centro */}
      <span className="absolute top-[20px] left-[20px] size-[4px] bg-frost/50" />
      <span className="absolute top-[20px] left-1/2 hidden size-[4px] -translate-x-1/2 bg-frost/35 sm:block" />
      <span className="absolute top-[20px] right-[20px] size-[4px] bg-frost/50" />

      <span className="absolute bottom-[20px] left-[20px] size-[3px] bg-frost/30" />
      <span className="absolute bottom-[20px] right-[20px] size-[3px] bg-frost/30" />

      {index ? (
        <span className="absolute top-[16px] right-[36px] hidden font-mono text-[10px] tracking-[0.24em] text-frost/50 sm:inline-block">
          NO.{index}
        </span>
      ) : null}
    </div>
  );
}
