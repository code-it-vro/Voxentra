import { type Metadata } from "next";
import { Ticker } from "~/components/Ticker";
import { Hero } from "~/components/Hero";
import { ScrollSequence } from "~/components/ScrollSequence";
import { Features } from "~/components/Features";
import { Footer } from "~/components/Footer";

export const metadata: Metadata = {
  title: "Voxentra | AI Conversation Training",
  description: "Master communication with real-time AI personas. The ultimate platform for conversation intelligence and soft skills training.",
  keywords: "AI training, communication skills, conversation intelligence, soft skills, voice AI",
  openGraph: {
    title: "Voxentra | AI Conversation Training",
    description: "Master communication with real-time AI personas.",
    type: "website",
    locale: "en_US",
    siteName: "Voxentra",
  },
  twitter: {
    card: "summary_large_image",
    title: "Voxentra - Train with AI",
    description: "Real-time conversation coaching powered by advanced AI.",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-lavender selection:text-black">
      <Ticker />
      <Hero />
      <ScrollSequence />
      <Features />
      <Footer />
    </main>
  );
}