import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface SyllabusWeek {
  week: number;
  focus: string;
  low: string;
  medium: string;
  high: string;
}

interface SyllabusTableProps {
  trackId?: string;
  trackTitle?: string;
}

const syllabusData: Record<string, SyllabusWeek[]> = {
  cbde: [
    {
      week: 1,
      focus: "Blockchain Fundamentals",
      low: "Intro to blockchain, history",
      medium: "Consensus algorithms basics",
      high: "Deep dive into cryptography",
    },
    {
      week: 2,
      focus: "Bitcoin & Proof of Work",
      low: "Bitcoin overview",
      medium: "Bitcoin mining explained",
      high: "Implement PoW mining simulation",
    },
    {
      week: 3,
      focus: "Ethereum & Smart Contracts",
      low: "Ethereum intro",
      medium: "Smart contract basics",
      high: "Advanced Solidity patterns",
    },
    {
      week: 4,
      focus: "Solana Architecture",
      low: "Solana overview",
      medium: "Sealevel runtime explained",
      high: "Low-level Solana internals",
    },
    {
      week: 5,
      focus: "Web3 Fundamentals",
      low: "Web3 concepts",
      medium: "Wallet interactions",
      high: "Build custom RPC client",
    },
    {
      week: 6,
      focus: "DeFi Primitives",
      low: "AMM basics",
      medium: "Yield farming mechanisms",
      high: "Advanced DeFi strategies",
    },
    {
      week: 7,
      focus: "NFTs & Tokens",
      low: "Token standards overview",
      medium: "Metaplex protocol",
      high: "Custom token contracts",
    },
    {
      week: 8,
      focus: "Security Fundamentals",
      low: "Common vulnerabilities",
      medium: "Audit methodologies",
      high: "Advanced exploit techniques",
    },
    {
      week: 9,
      focus: "dApp Development",
      low: "Wallet integration basics",
      medium: "Full stack dApp",
      high: "Optimize gas & performance",
    },
    {
      week: 10,
      focus: "Testing & Deployment",
      low: "Unit testing intro",
      medium: "Integration testing",
      high: "Mainnet deployment strategy",
    },
    {
      week: 11,
      focus: "Real World Projects",
      low: "Portfolio project setup",
      medium: "Multi-contract system",
      high: "Production-grade dApp",
    },
    {
      week: 12,
      focus: "Capstone & Certification",
      low: "Final review & exam",
      medium: "Advanced project review",
      high: "Industry-level assessment",
    },
  ],
};

export function SyllabusTable({ trackId, trackTitle }: SyllabusTableProps) {
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set());
  const data = trackId ? syllabusData[trackId] || syllabusData.cbde : syllabusData.cbde;

  const toggleWeek = (week: number) => {
    const newExpanded = new Set(expandedWeeks);
    if (newExpanded.has(week)) {
      newExpanded.delete(week);
    } else {
      newExpanded.add(week);
    }
    setExpandedWeeks(newExpanded);
  };

  return (
    <section className="w-full py-16 md:py-24">
      <div className="container px-4">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-gradient">
            {trackTitle ? `${trackTitle} Syllabus` : "Curriculum Overview"}
          </h2>
          <p className="text-foreground/70 max-w-2xl">
            12-week comprehensive program with flexible intensity levels. Weekly
            General Assembly every Sunday 6–8 PM UTC.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-lg cosmic-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/30 bg-primary/10">
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
                  Week
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">
                  Focus
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-secondary">
                  Low Intensity
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-secondary">
                  Medium Intensity
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-secondary">
                  High Intensity
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr
                  key={row.week}
                  className={`border-b border-primary/20 hover:bg-primary/5 transition-colors ${
                    idx % 2 === 0 ? "bg-primary/2" : ""
                  }`}
                >
                  <td className="px-4 py-3 text-sm font-mono text-primary font-semibold">
                    Week {row.week}
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground font-medium">
                    {row.focus}
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground/70">
                    {row.low}
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground/70">
                    {row.medium}
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground/70">
                    {row.high}
                  </td>
                </tr>
              ))}
              <tr className="bg-accent/5 border-t-2 border-accent/30">
                <td colSpan={5} className="px-4 py-3 text-sm text-foreground">
                  📅 <span className="font-semibold">Weekly Assembly:</span> Every
                  Sunday 6–8 PM UTC (Discord General Assembly Channel)
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-3">
          {data.map((row) => (
            <div key={row.week} className="cosmic-card">
              <button
                onClick={() => toggleWeek(row.week)}
                className="w-full flex items-center justify-between gap-4 py-2"
              >
                <div className="flex-1 text-left">
                  <h4 className="font-semibold text-foreground">
                    Week {row.week}: {row.focus}
                  </h4>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-primary transition-transform ${
                    expandedWeeks.has(row.week) ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedWeeks.has(row.week) && (
                <div className="pt-4 border-t border-primary/20 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-secondary mb-1">
                      LOW INTENSITY
                    </p>
                    <p className="text-sm text-foreground/70">{row.low}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-secondary mb-1">
                      MEDIUM INTENSITY
                    </p>
                    <p className="text-sm text-foreground/70">{row.medium}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-secondary mb-1">
                      HIGH INTENSITY
                    </p>
                    <p className="text-sm text-foreground/70">{row.high}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div className="cosmic-card bg-accent/5 border-accent/30">
            <p className="text-sm text-foreground">
              📅 <span className="font-semibold">Weekly Assembly:</span> Every
              Sunday 6–8 PM UTC (Discord General Assembly Channel)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
