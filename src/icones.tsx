import type { SVGProps } from "react";

/*
 * Ícones em SVG embutido (sem dependência de biblioteca de ícones). Traçado
 * dos ícones do Lucide (https://lucide.dev, licença ISC): 24×24, contorno de
 * 2px, cor = currentColor (segue a cor do texto).
 */
type PropsIcone = SVGProps<SVGSVGElement>;

function Icone({ children, ...props }: PropsIcone) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const IconeBusca = (p: PropsIcone) => (
  <Icone {...p}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </Icone>
);

export const IconeFechar = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Icone>
);

export const IconeSetaCima = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="m18 15-6-6-6 6" />
  </Icone>
);

export const IconeSetaBaixo = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="m6 9 6 6 6-6" />
  </Icone>
);

export const IconeSetasCimaBaixo = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="m7 15 5 5 5-5" />
    <path d="m7 9 5-5 5 5" />
  </Icone>
);

export const IconeAnterior = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="m15 18-6-6 6-6" />
  </Icone>
);

export const IconeProxima = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="m9 18 6-6-6-6" />
  </Icone>
);

export const IconePrimeira = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="m11 17-5-5 5-5" />
    <path d="m18 17-5-5 5-5" />
  </Icone>
);

export const IconeUltima = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="m6 17 5-5-5-5" />
    <path d="m13 17 5-5-5-5" />
  </Icone>
);

export const IconeColunas = (p: PropsIcone) => (
  <Icone {...p}>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
    <path d="M15 3v18" />
  </Icone>
);

export const IconeArrastar = (p: PropsIcone) => (
  <Icone {...p}>
    <circle cx="9" cy="12" r="1" />
    <circle cx="9" cy="5" r="1" />
    <circle cx="9" cy="19" r="1" />
    <circle cx="15" cy="12" r="1" />
    <circle cx="15" cy="5" r="1" />
    <circle cx="15" cy="19" r="1" />
  </Icone>
);

export const IconeFixarEsquerda = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="M3 19V5" />
    <path d="m13 6-6 6 6 6" />
    <path d="M7 12h14" />
  </Icone>
);

export const IconeFixarDireita = (p: PropsIcone) => (
  <Icone {...p}>
    <path d="M17 12H3" />
    <path d="m11 18 6-6-6-6" />
    <path d="M21 5v14" />
  </Icone>
);

export const IconeReticencias = (p: PropsIcone) => (
  <Icone {...p}>
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </Icone>
);
