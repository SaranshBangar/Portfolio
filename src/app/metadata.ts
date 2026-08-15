import { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Saransh Bangar",
  description: "A minimalist personal website",
  generator: "Next.js",
  applicationName: "Saransh Bangar",
  keywords: ["Saransh Bangar", "homepage", "bio", "writing", "Next.js", "personal site"],
  authors: [{ name: "Saransh Bangar" }],
  creator: "Saransh Bangar",
  publisher: "Saransh Bangar",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.bangarji.com/"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Saransh Bangar",
    description: "A minimalist personal website",
    url: "https://www.bangarji.com/",
    siteName: "Saransh Bangar",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Saransh Bangar personal website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saransh Bangar",
    description: "A minimalist personal website",
    creator: "@SaranshBangar",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: [{ url: "/favicon.ico" }],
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
};
