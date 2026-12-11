import localFont from "next/font/local";

// The typefaces from the two Figma case studies, stored in app/fonts/ so the
// site never has to ask Google for them. All three are free (SIL Open Font License).
// Each one becomes a CSS variable, e.g. font-family: var(--font-archivo).

// Archivo: the Sunday case study (headings and text). One "variable" file covers every weight.
export const archivo = localFont({
  src: "./fonts/archivo-variable.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
});

// Instrument Serif Italic: the Sunday pull quote.
export const instrumentSerif = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  style: "italic",
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

// Archivo Black: the big Karl Arsch headlines.
export const archivoBlack = localFont({
  src: "./fonts/archivo-black.woff2",
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

// Put this on a page's outer element to make all three variables available there.
export const designFonts = `${archivo.variable} ${instrumentSerif.variable} ${archivoBlack.variable}`;
