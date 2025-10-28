import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./Component/common/Navbar";
import Footer from "./Component/common/Footer";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Khan Interior - Interior Design Studio in Sector 153, Noida",
  description:
    "Khan Interior is a modern interior design studio in Sector 153, Noida offering elegant, nature-inspired designs for homes and offices. Contact us at +91 7819004337 or +91 9650984337.",
  keywords: [
    "Khan Interior",
    "Khan Interior Noida",
    "Interior Design Studio Noida",
    "Home Interior Noida",
    "Office Interior Design",
    "Luxury Interior Designers",
    "Modern Interior Studio Noida",
    "Interior Decorators Sector 153",
    "Best Interior Design Studio In Noida",
  ],
  openGraph: {
    title: "Khan Interior | Interior & Design Studio in Noida",
    description:
      " +917819004337 Transform your space with Khan Interior – Expert designers in Sector 153, Noida. Contact us for modern, elegant, and customized interior solutions.",
    type: "website",
    locale: "en_IN",
    siteName: "Khan Interior",
  },
  alternates: {
    canonical: "https://khaninterior.in",
  },
  authors: [{ name: "Khan Interior", url: "https://khaninterior.in" }],
  metadataBase: new URL("https://khaninterior.in"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Basic SEO Meta */}
        <meta
          name="geo.region"
          content="IN-UP"
        />
        <meta
          name="geo.placename"
          content="Noida, Uttar Pradesh"
        />
        <meta
          name="geo.position"
          content="28.5466;77.4933"
        />
        <meta
          name="ICBM"
          content="28.5466, 77.4933"
        />
        <meta
          name="author"
          content="Khan Interior - Interior Design Studio in Noida"
        />
        <meta
          name="robots"
          content="index, follow"
        />
        <meta
          name="theme-color"
          content="#e9edc9"
        />

        {/* Contact Schema for Local SEO */}
        <Script id="localbusiness-schema" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "InteriorDesignService",
            name: "Khan Interior",
            image: "https://khaninteriordecor.in/logo.png",
            "@id": "https://khaninteriordecor.in",
            url: "https://khaninteriordecor.in",
            telephone: ["+917819004337", "+919650984337"],
            email: "aasifkhanjiii2@gmail.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Sector 153",
              addressLocality: "Noida",
              addressRegion: "Uttar Pradesh",
              postalCode: "201310",
              addressCountry: "IN",
            },
            description:
              "Khan Interior provides premium home and office interior design services in Sector 153, Noida. From concept to creation, we design spaces that inspire.",
            openingHours: "Mo-Sa 09:00-19:00",
            areaServed: {
              "@type": "Place",
              name: "Noida, Delhi NCR, India",
            },
          })}
        </Script>
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#e9edc9] text-[#333]`}
      >
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />

        {/* Contact Footer Schema */}
        <Script id="contact-schema" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPoint",
            telephone: "+917819004337",
            contactType: "customer support",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          })}
        </Script>
      </body>
    </html>
  );
}
