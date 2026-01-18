import "~/styles/globals.css";
import { SmoothScroll } from "~/components/SmoothScroll";

import { type Metadata } from "next";
import { Geist, Inter } from "next/font/google";

import { TRPCReactProvider } from "~/trpc/react";

export const metadata: Metadata = {
  title: "Voxentra.ai - Real-Time AI Conversation Training Platform",
  description:
    "Train the conversation. Voxentra.ai is a real-time AI conversation training platform where users talk to AI personas and receive structured performance analytics.",
  keywords: [
    "AI conversation training",
    "voice AI",
    "performance analytics",
    "conversation intelligence",
    "AI coaching",
  ],
  openGraph: {
    title: "Voxentra.ai - Train the Conversation",
    description:
      "Real-time AI conversation training with structured performance analytics",
    type: "website",
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <SmoothScroll>
          <TRPCReactProvider>{children}</TRPCReactProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
