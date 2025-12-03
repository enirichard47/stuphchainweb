import {
  Code2,
  Megaphone,
  Anchor,
  Image,
  TrendingUp,
  Shield,
} from "lucide-react";
import { TrackCard, Track } from "./TrackCard";

interface LearningTracksProps {
  onEnroll?: (trackId: string, intensity: "low" | "medium" | "high") => void;
}

export function LearningTracks({ onEnroll }: LearningTracksProps) {
  const tracks: Track[] = [
    {
      id: "cbde",
      title: "Blockchain Development",
      code: "CBDE",
      description:
        "Master blockchain fundamentals, consensus mechanisms, and build your first dApp.",
      duration: 12,
      icon: "⛓️",
      price: "50 DGM or ₦50,000",
    },
    {
      id: "cwmp",
      title: "Web3 Marketing",
      code: "CWMP",
      description:
        "Learn Web3 marketing strategies, community building, and token economics.",
      duration: 12,
      icon: "📢",
      price: "50 DGM or ₦50,000",
    },
    {
      id: "ssca",
      title: "Solana Smart Contracts with Anchor",
      code: "SSCA",
      description:
        "Build production-ready smart contracts on Solana using Anchor framework.",
      duration: 12,
      icon: "⚓",
      price: "50 DGM or ₦50,000",
    },
    {
      id: "mnft",
      title: "NFT Creation & Metaplex",
      code: "MNFT",
      description:
        "Create, mint, and manage NFTs on Solana with Metaplex standards.",
      duration: 12,
      icon: "🖼️",
      price: "50 DGM or ₦50,000",
    },
    {
      id: "cdefi",
      title: "DeFi on Solana",
      code: "CDeFi",
      description:
        "Explore DeFi protocols, yield farming, and liquidity pools on Solana.",
      duration: 12,
      icon: "💰",
      price: "50 DGM or ₦50,000",
    },
    {
      id: "cwsa",
      title: "Web3 Security & Auditing",
      code: "CWSA",
      description:
        "Learn to audit smart contracts and implement Web3 security best practices.",
      duration: 12,
      icon: "🔒",
      price: "50 DGM or ₦50,000",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-b from-background to-primary/5">
      <div className="container px-4">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-gradient">
            Six Learning Tracks
          </h2>
          <p className="text-foreground/70 max-w-2xl">
            Choose your path and master Web3 development, marketing, security,
            or DeFi on Solana.
          </p>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              onEnroll={onEnroll}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-foreground/60 mb-4">
            Not sure which track is for you?
          </p>
          <button className="btn-glow px-6 py-2 rounded-lg border border-secondary/50 bg-secondary/5 text-secondary font-semibold text-sm hover:bg-secondary/10 transition-all">
            Schedule a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
