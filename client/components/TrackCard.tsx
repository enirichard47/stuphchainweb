import { Zap, Trophy } from "lucide-react";
import { useState } from "react";

export interface Track {
  id: string;
  title: string;
  code: string;
  description: string;
  duration: number;
  icon: React.ReactNode;
  price: string;
}

interface TrackCardProps {
  track: Track;
  onEnroll?: (trackId: string, intensity: "low" | "medium" | "high") => void;
}

export function TrackCard({ track, onEnroll }: TrackCardProps) {
  const [selectedIntensity, setSelectedIntensity] = useState<
    "low" | "medium" | "high"
  >("medium");

  return (
    <div className="group cosmic-card h-full hover:border-primary/60 hover:shadow-[0_0_30px_rgba(139,0,255,0.3)] transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{track.icon}</span>
            <span className="text-xs font-mono text-secondary bg-secondary/10 px-2 py-1 rounded">
              {track.code}
            </span>
          </div>
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {track.title}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-foreground/70 mb-4 line-clamp-2">
        {track.description}
      </p>

      {/* Duration */}
      <div className="flex items-center gap-2 text-sm text-secondary mb-4">
        <Zap className="w-4 h-4" />
        <span className="font-medium">{track.duration}-Week Course</span>
      </div>

      {/* Certification Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 mb-6">
        <Trophy className="w-4 h-4 text-accent" />
        <span className="text-xs text-accent font-semibold">
          NFT Certificate
        </span>
      </div>

      <div className="space-y-4 pt-4 border-t border-primary/20">
        {/* Intensity Selector */}
        <div>
          <label className="text-xs font-semibold text-foreground/80 block mb-2">
            SELECT INTENSITY
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["low", "medium", "high"].map((intensity) => (
              <button
                key={intensity}
                onClick={() =>
                  setSelectedIntensity(intensity as "low" | "medium" | "high")
                }
                className={`py-2 rounded-md text-xs font-medium transition-all duration-200 ${
                  selectedIntensity === intensity
                    ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(139,0,255,0.5)]"
                    : "bg-primary/10 text-primary border border-primary/30 hover:border-primary/60"
                }`}
              >
                {intensity.charAt(0).toUpperCase() + intensity.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="pt-2">
          <p className="text-sm text-foreground/70 mb-3 font-mono">
            💰 {track.price}
          </p>
        </div>

        {/* Enroll Button */}
        <button
          onClick={() => onEnroll?.(track.id, selectedIntensity)}
          className="w-full btn-glow px-4 py-2 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:bg-secondary/90 transition-all"
        >
          Enroll Now
        </button>
      </div>
    </div>
  );
}
