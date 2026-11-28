import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Candy AI: AI Girlfriend App | Chat w/ Pics, Voice, & Video",
  description: "Create personalized virtual companions and explore realistic AI characters through chat, pictures, voice, and video.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

