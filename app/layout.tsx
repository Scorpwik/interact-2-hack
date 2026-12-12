import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { ThemeProvider } from "next-themes";
import "./globals.css";

import { IndicadorCarga } from "@/components/layout/IndicadorCarga";

const fuenteDisplay = localFont({
  src: [
    {
      path: "./fuentes/BigShouldersDisplay-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fuentes/BigShouldersDisplay-900.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--fuente-display-local",
  display: "swap",
  fallback: ["Arial Narrow", "sans-serif"],
});

const fuenteTexto = localFont({
  src: [
    { path: "./fuentes/Sora-400.woff2", weight: "400", style: "normal" },
    { path: "./fuentes/Sora-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--fuente-texto-local",
  display: "swap",
  fallback: ["Segoe UI", "sans-serif"],
});

const DESCRIPCION_VISTA =
  "Herramienta para el staff del hackathon Interact2Hack: tareas por turno y tablero de cumplimiento.";

const IMAGEN_VISTA = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Interact2Hack, herramienta para el staff del hackathon",
  type: "image/png",
};

const SITIO = "https://interact-2-hack.vercel.app";

function baseDeMetadata(): URL {
  if (process.env.VERCEL_ENV === "preview") {
    const host = process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL;
    if (host) return new URL(`https://${host}`);
  }
  return new URL(SITIO);
}

export const metadata: Metadata = {
  metadataBase: baseDeMetadata(),
  title: "Interact2Hack",
  description: "Organización de staff del Interact2Hack",
  openGraph: {
    title: "Interact2Hack",
    description: DESCRIPCION_VISTA,
    url: "/",
    type: "website",
    locale: "es_EC",
    images: [IMAGEN_VISTA],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interact2Hack",
    description: DESCRIPCION_VISTA,
    images: [IMAGEN_VISTA],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fuenteDisplay.variable} ${fuenteTexto.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-fondo font-texto text-texto">
        <ThemeProvider attribute="class" forcedTheme="dark" enableSystem={false}>
          <Suspense fallback={null}>
            <IndicadorCarga />
          </Suspense>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
