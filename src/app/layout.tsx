import type { Metadata } from "next";
import "./globals.css";
import { EnquiryProvider } from "@/components/EnquiryContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://ferayinteriors.in"),
  title: {
    default: "Feray Interiors | Luxury 3D Architectural & Turnkey Interior Designers",
    template: "%s | Feray Interiors",
  },
  description:
    "Feray Interiors is a luxury 3D architectural and turnkey interior design studio serving Bangalore, Tirupati, and Chennai. Explore our furnished 3D villa, 45+ material finishes, POP ceilings, modular kitchens, and build your interiors starting at 99/- Rs with Flexible, Feasible, Fast & Finest execution.",
  keywords: [
    "Feray Interiors",
    "Feray",
    "Feray interior designers",
    "Feray Interiors Bangalore",
    "Feray Interiors Tirupati",
    "Feray Interiors Chennai",
    "ferayinteriors.in",
    "luxury interior designers in Bangalore",
    "luxury interior designers in Chennai",
    "best interior designers in Tirupati",
    "turnkey villa interiors India",
    "3D architectural interior design website",
    "interactive 3D luxury home interiors",
    "modular kitchen and wardrobe designers",
    "bespoke almirah and crockery showcase design",
    "POP false ceiling and timber baffle ceiling",
    "Italian marble and quartz countertop interiors",
    "pooja mandir interior design teakwood",
    "commercial and residential turnkey interiors",
    "interiors starting at 99 Rs",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://ferayinteriors.in",
    siteName: "Feray Interiors",
    title: "Feray Interiors | Luxury 3D Architectural & Turnkey Interior Designers",
    description:
      "Experience our fully furnished 2-storey 3D luxury villa. Residential, villa & commercial interiors across Bangalore, Tirupati & Chennai—Flexible, Feasible, Fast & Finest delivery starting at 99/- Rs.",
    images: [
      {
        url: "/images/villa/exterior-dusk.jpg",
        width: 1200,
        height: 675,
        alt: "Feray Interiors 3D Luxury Architectural Villa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Feray Interiors | Luxury 3D Architectural Interiors",
    description:
      "Explore our furnished 3D luxury villa & 45-item materials catalogue. Studios in Bangalore, Tirupati & Chennai. Build your interiors starting at 99/- Rs.",
    images: ["/images/villa/exterior-dusk.jpg"],
  },
};

const studioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://ferayinteriors.in/#organization",
      name: "Feray Interiors",
      alternateName: ["Feray", "Feray Interiors Studio"],
      url: "https://ferayinteriors.in",
      sameAs: [
        "https://www.instagram.com/ferayinteriors?avpt=NTN1d3J3NTh1bHBx",
        "https://www.facebook.com/FerayInteriors",
        "https://www.youtube.com/@ferayinteriors",
        "https://www.linkedin.com/company/ferayinteriors/",
      ],
      telephone: "+91-86183-69768",
      email: "studio@ferayinteriors.in",
      slogan: "Where Every Space Finds Its Light · Build Your Interiors Starting at 99/- Rs",
      priceRange: "₹99 starter design assessment & bespoke turnkey packages",
      image: "https://ferayinteriors.in/images/villa/exterior-dusk.jpg",
      areaServed: [
        { "@type": "City", name: "Bangalore" },
        { "@type": "City", name: "Tirupati" },
        { "@type": "City", name: "Chennai" },
      ],
      knowsAbout: [
        "Luxury Residential Interior Design",
        "3D Architectural Visualization",
        "Modular Kitchens & Wardrobes",
        "POP False Ceilings & Timber Baffle Ceilings",
        "Turnkey Villa & Commercial Execution",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://ferayinteriors.in/#website",
      url: "https://ferayinteriors.in",
      name: "Feray Interiors",
      publisher: { "@id": "https://ferayinteriors.in/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Manrope:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studioSchema) }}
        />
      </head>
      <body className="min-h-screen antialiased bg-[#FAF8F4] text-[#252522]">
        <EnquiryProvider>{children}</EnquiryProvider>
      </body>
    </html>
  );
}
