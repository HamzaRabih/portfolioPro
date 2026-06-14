import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hamza-rabih.vercel.app"),
  title: "Hamza RABIH — Développeur Java/Angular & Expert IA | Casablanca",
  description:
    "Ingénieur fullstack spécialisé Java Spring Boot, Angular, ERP Sage et agents IA. Développement d'applications sur mesure, intégration ERP et automatisation IA à Casablanca.",
  openGraph: {
    title: "Hamza RABIH — Développeur Java/Angular & Expert IA | Casablanca",
    description:
      "Ingénieur fullstack spécialisé Java Spring Boot, Angular, ERP Sage et agents IA. Développement d'applications sur mesure, intégration ERP et automatisation IA à Casablanca.",
    type: "website",
    locale: "fr_MA",
    url: "https://hamza-rabih.vercel.app",
    siteName: "Hamza RABIH Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamza RABIH — Développeur Java/Angular & Expert IA | Casablanca",
    description:
      "Ingénieur fullstack spécialisé Java Spring Boot, Angular, ERP Sage et agents IA. Développement d'applications sur mesure, intégration ERP et automatisation IA à Casablanca."
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hamza RABIH",
    jobTitle: "Ingénieur Logiciel & Expert Java/Angular",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Casablanca",
      addressCountry: "Maroc"
    },
    email: "hamzarabih98@gmail.com",
    sameAs: ["https://www.linkedin.com/in/hamza-rabih/", "https://github.com/HamzaRabih"]
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Hamza RABIH Digital Studio",
    image: "https://hamza-rabih.vercel.app/og-image.png",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Casablanca",
      addressCountry: "Maroc"
    },
    areaServed: ["Maroc", "Casablanca", "France", "Europe"]
  };

  return (
    <html lang="fr" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-bg-primary font-sans text-text-primary antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
