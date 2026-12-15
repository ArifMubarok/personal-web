import type { Metadata } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";

// Newsreader for headings: a text serif with optical sizes, so the page reads like a set document.
// IBM Plex Sans for body: engineered, plain, with clear tabular figures for dates and numbers.
const newsreader = Newsreader({ subsets: ["latin"], variable: "--nf-newsreader", display: "swap" });
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--nf-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arif Rahman Mubarok, Software Engineer",
  description:
    "Software Engineer in Jakarta building Malaysia's IRB-compliant e-Invoice integration and retail systems (POS, ERP, Loyalty) for clients in Indonesia and Malaysia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plex.variable}`}>
      <body>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-ink px-4 py-3 text-sm font-medium text-white focus:translate-y-0"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
