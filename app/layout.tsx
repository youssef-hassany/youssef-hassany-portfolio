import type { Metadata } from "next";
import { Caveat, Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Header from "./components/Header";
import Footer from "./components/Footer";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  metadataBase: new URL("https://youssef-hassany.opsh.io/"),
  title: {
    default: "Youssef Hassany - Frontend Developer | Portfolio",
    template: "%s | Youssef Hassany - Frontend Developer",
  },
  description:
    "Experienced Frontend Developer specializing in React, Next.js, and modern web technologies. View my portfolio of innovative web applications and get in touch.",
  keywords: [
    "Frontend Developer",
    "React Developer",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Web Development",
    "Portfolio",
  ],
  authors: [
    { name: "Youssef Hassany", url: "https://youssef-hassany.opsh.io/" },
  ],
  creator: "Youssef Hassany",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://youssef-hassany.opsh.io/",
    title: "Youssef Hassany - Frontend Developer Portfolio",
    description:
      "Experienced Frontend Developer specializing in React, Next.js, and modern web technologies.",
    siteName: "Youssef Hassany Portfolio",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Youssef Hassany - Frontend Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Youssef Hassany - Frontend Developer Portfolio",
    description:
      "Experienced Frontend Developer specializing in React, Next.js, and modern web technologies.",
    images: ["/images/og-image.jpg"],
    creator: "@yourusername",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://youssef-hassany.opsh.io/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Youssef Hassany",
              jobTitle: "Frontend Developer",
              url: "https://youssef-hassany.opsh.io/",
              sameAs: [
                "https://github.com/yourusername",
                "https://linkedin.com/in/yourusername",
                "https://twitter.com/yourusername",
              ],
              knowsAbout: [
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Tailwind CSS",
                "Node.js",
                "Web Development",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${sans.variable} ${hand.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
