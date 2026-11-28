import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://goal-make-a-clone-site-of.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Candy AI: AI Girlfriend App | Chat w/ Pics, Voice, & Video",
  description: "Create personalized virtual companions and explore realistic AI characters through private chat, pictures, voice, and video.",
  applicationName: "Candy AI",
  keywords: ["Candy AI", "AI girlfriend", "AI companion", "AI character chat", "virtual companion"],
  authors: [{ name: "Candy AI" }],
  creator: "Candy AI",
  publisher: "Candy AI",
  alternates: { canonical: "/" },
  icons: {
    icon: "/media/favicon.png",
    apple: "/media/favicon.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Candy AI",
    title: "Candy AI: AI Girlfriend App | Chat w/ Pics, Voice, & Video",
    description: "Create personalized AI companions and chat with realistic characters through pictures, voice, and video.",
    images: [{ url: "/media/og-candy.png", width: 1200, height: 630, alt: "Candy AI characters" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Candy AI: AI Girlfriend App",
    description: "Create personalized AI companions and chat with realistic characters.",
    images: ["/media/og-candy.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

