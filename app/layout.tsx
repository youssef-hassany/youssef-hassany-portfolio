import type { Metadata } from "next";
import { Anton, Comic_Neue, Geist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Intro from "./components/Intro";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});
const hand = Comic_Neue({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-comic",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://youssef-hassany.opsh.io/"),
  title: {
    default: "Youssef Hassany - Software Developer | Portfolio",
    template: "%s | Youssef Hassany - Software Developer",
  },
  description:
    "Software developer who loves to build stuff, working with React, Next.js, NestJS and Python. View my projects and get in touch.",
  keywords: [
    "Software Developer",
    "React Developer",
    "Next.js",
    "NestJS",
    "Python",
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
    title: "Youssef Hassany - Software Developer Portfolio",
    description:
      "Software developer who loves to build stuff, working with React, Next.js, NestJS and Python.",
    siteName: "Youssef Hassany Portfolio",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Youssef Hassany - Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Youssef Hassany - Software Developer Portfolio",
    description:
      "Software developer who loves to build stuff, working with React, Next.js, NestJS and Python.",
    images: ["/images/og-image.jpg"],
    creator: "@ywsf_hassany",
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
              jobTitle: "Software Developer",
              url: "https://youssef-hassany.opsh.io/",
              sameAs: [
                "https://github.com/youssef-hassany",
                "https://www.linkedin.com/in/youssef-hassany-862a37284/",
                "https://x.com/ywsf_hassany",
              ],
              knowsAbout: [
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Tailwind CSS",
                "Node.js",
                "NestJS",
                "Python",
                "Web Development",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${sans.variable} ${display.variable} ${hand.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Intro />
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
