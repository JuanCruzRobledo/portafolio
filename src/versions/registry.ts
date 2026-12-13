// Every approved visual version of the home page, newest first. The text is the
// same in all of them (src/i18n); only the presentation changes.
// To add one, see design-system/VERSIONES.md.

/** The colours that the loop blends from one version into the next. */
export interface Palette {
  paper: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  rule: string;
  /** Shape behind the portrait, if the version has one. */
  deep: string;
}

export interface Version {
  id: string;
  colors: { light: Palette; dark: Palette };
  portrait: { light: string; dark: string };
}

export const versions: Version[] = [
  {
    id: "malbec",
    colors: {
      light: { paper: "#efe6d2", ink: "#1d1210", muted: "#57453f", accent: "#7a1f3d", accentInk: "#ffffff", rule: "#7a1f3d", deep: "#d9a7b0" },
      dark: { paper: "#16120f", ink: "#f5f0e6", muted: "#c9bfb2", accent: "#e0a526", accentInk: "#16120f", rule: "#e0a526", deep: "#7a1f3d" },
    },
    portrait: { light: "/identidad/foto-dia.webp", dark: "/identidad/foto-noche.webp" },
  },
  {
    id: "plano",
    colors: {
      light: { paper: "#e8e8e4", ink: "#131313", muted: "#484843", accent: "#b32e04", accentInk: "#ffffff", rule: "#131313", deep: "transparent" },
      dark: { paper: "#121212", ink: "#ecebe6", muted: "#bdbcb5", accent: "#ff6b39", accentInk: "#121212", rule: "#ecebe6", deep: "transparent" },
    },
    portrait: { light: "/retrato/retrato-claro.png", dark: "/retrato/retrato-oscuro.png" },
  },
];
