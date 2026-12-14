import type { Metadata } from "next";
import { Inter, Space_Grotesk, Bebas_Neue, Syne, Space_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Preloader } from "@/components/ui/Preloader";
import { PERSONAL_INFO } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://shishir1290.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: "/icon.svg",
  },
  title: "MD Sadmanur Islam Shishir | Full Stack Developer & Software Engineer",
  description:
    "Explore the portfolio of MD Sadmanur Islam Shishir, a Full Stack Developer working with React, Next.js, Node.js, NestJS, PHP, .NET, and modern web technologies.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "MD Sadmanur Islam Shishir | Full Stack Developer & Software Engineer",
    description:
      "Immersive 3D developer portfolio showcasing full-stack web applications, real-time systems, computer graphics, and engineering journey.",
    url: SITE_URL,
    siteName: "MD Sadmanur Islam Shishir Portfolio",
    type: "website",
    images: [
      {
        url: "/images/profile/shishir.png",
        width: 800,
        height: 1000,
        alt: "MD Sadmanur Islam Shishir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MD Sadmanur Islam Shishir | Full Stack Developer",
    description:
      "Immersive 3D developer portfolio built with Next.js, TypeScript, React Three Fiber, and Three.js.",
    images: ["/images/profile/shishir.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: PERSONAL_INFO.name,
        jobTitle: PERSONAL_INFO.title,
        email: `mailto:${PERSONAL_INFO.email}`,
        telephone: PERSONAL_INFO.phone,
        url: SITE_URL,
        sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gazipur",
          addressCountry: "Bangladesh",
        },
        worksFor: {
          "@type": "Organization",
          name: "Pakiza Software Limited",
          url: "https://pakizasoftware.com/",
        },
      },
      {
        "@type": "WebSite",
        name: "MD Sadmanur Islam Shishir | 3D Developer Portfolio",
        url: SITE_URL,
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${bebasNeue.variable} ${syne.variable} ${spaceMono.variable}`}
    >
      <body className="antialiased selection:bg-[#6366F1]/40 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <Preloader />
          <CustomCursor />
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

