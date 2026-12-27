import type { Metadata } from "next";
import { Bodoni_Moda, IBM_Plex_Mono, Raleway } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Duta Setyawan — UI/UX Designer & Front-End Developer",
  description:
    "Portofolio Duta Setyawan, mahasiswa Ilmu Komputer FMIPA UNJ dengan fokus desain UI/UX dan pengembangan front-end.",
  openGraph: {
    title: "Duta Setyawan — UI/UX Designer & Front-End Developer",
    description:
      "Mahasiswa Ilmu Komputer FMIPA UNJ. Fokus pada desain UI/UX, front-end web, mobile Flutter, dan integrasi AI.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${bodoni.variable} ${raleway.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col font-sans">
        <div
          aria-hidden="true"
          className="bg-grid-dark pointer-events-none fixed inset-0 z-0"
        />
        <div className="relative z-10 flex flex-1 flex-col">
          <LanguageProvider>{children}</LanguageProvider>
        </div>
      </body>
    </html>
  );
}
