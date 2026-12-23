import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { SplashScreen } from "@/components/splash-screen";
import { SITE } from "@/lib/site-content";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://pinehills.edu.pk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pine Hills Institute of Nursing & Allied Health Sciences — Abbottabad | KMU Affiliated",
    template: "%s · Pine Hills INAHS",
  },
  description:
    "KMU-affiliated nursing & allied health training in Abbottabad. BSN, Post-RN, CNA, LHV & allied programs. Apply now — clinical training at Ayub Medical Complex.",
  keywords: [
    "Pine Hills",
    "INAHS Abbottabad",
    "nursing college Pakistan",
    "BS Nursing",
    "KMU affiliated",
    "allied health sciences",
    "Post RN BSN",
    "CNA",
    "LHV",
    "Radiology Technology",
    "healthcare education Abbottabad",
  ],
  authors: [{ name: "Pine Hills INAHS" }],
  creator: "Pine Hills INAHS",
  icons: {
    icon: "/images/site/logo.png",
    apple: "/images/site/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: "Pine Hills INAHS",
    title: "Pine Hills — Institute of Nursing & Allied Health Sciences",
    description:
      "Preparing the next generation of healthcare professionals through knowledge, clinical excellence and compassion. KMU-affiliated. Abbottabad.",
    images: [{ url: "/images/site/campus-building-hero.jpg", width: 1779, height: 884 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pine Hills — Care Begins With Knowledge",
    description:
      "KMU-affiliated Institute of Nursing & Allied Health Sciences, Abbottabad.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F4EC" },
    { media: "(prefers-color-scheme: dark)", color: "#07120f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: SITE.fullName,
  alternateName: SITE.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/site/logo.png`,
  image: `${SITE_URL}/images/site/campus-building-hero.jpg`,
  telephone: [SITE.phone1, SITE.phone2],
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address,
    addressLocality: SITE.city,
    addressCountry: "PK",
  },
  foundingDate: SITE.founded,
  sameAs: Object.values(SITE.socials),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${manrope.variable} font-body antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <SplashScreen />
        </ThemeProvider>
      </body>
    </html>
  );
}
