import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";

/* Both families cover Arabic and Latin, so the two languages look like one brand. */
export const display = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-display",
});

export const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const fontVariables = `${display.variable} ${body.variable}`;
