import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  Bebas_Neue,
  DM_Serif_Display,
  Space_Mono,
  Barlow_Condensed,
  Space_Grotesk,
} from "next/font/google";
import "@/styles/globals.css";

// Behaviour-only enhancement (no rendered output) — defer past first paint.
const CustomCursor = dynamic(
  () => import("@/components/layout/CustomCursor"),
  { ssr: false },
);

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});
const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-barlow",
  display: "swap",
});
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Component Library",
  description: "Reusable section + button component prototype.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bebas.variable} ${dmSerif.variable} ${spaceMono.variable} ${barlow.variable} ${grotesk.variable}`}
    >
      <body className="font-grotesk bg-background text-foreground antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
