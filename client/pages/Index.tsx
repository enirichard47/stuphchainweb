import { Hero } from "../components/Hero";
import { LearningTracks } from "../components/LearningTracks";
import { SyllabusTable } from "../components/SyllabusTable";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";

export default function Index() {
  const { connected } = useWallet();
  const { setVisible } = useWalletModal();

  const handleExplore = () => {
    const element = document.getElementById("tracks-section");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleEnroll = (trackId: string, intensity: "low" | "medium" | "high") => {
    if (!connected) {
      setVisible(true);
      return;
    }
    alert(`Enrolled in track ${trackId} with ${intensity} intensity!`);
  };

  return (
    <div className="w-full bg-background text-foreground">
      {/* Hero Section */}
      <Hero
        onExplore={handleExplore}
      />

      {/* Learning Tracks Section */}
      <section id="tracks-section" className="w-full">
        <LearningTracks onEnroll={handleEnroll} />
      </section>

      {/* Syllabus Section */}
      <section className="w-full">
        <SyllabusTable trackTitle="Blockchain Development" />
      </section>

      {/* Info Section */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-b from-background to-primary/5">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gradient">
                Why Stuph Chain Web3 Academy?
              </h2>
              <ul className="space-y-4">
                {[
                  "🚀 Launch-ready with Solana speed and efficiency",
                  "💡 Taught by industry experts with H-1B pathway focus",
                  "🎓 NFT certificates recognized across Web3",
                  "🌍 African-Web3 fusion with global standards",
                  "💰 Multiple payment options (DGM or ₦aira)",
                  "📚 Flexible intensity levels for all skill levels",
                ].map((item) => (
                  <li
                    key={item}
                    className="text-base text-foreground/80 flex items-start gap-3"
                  >
                    <span className="text-xl">{item.split(" ")[0]}</span>
                    <span>{item.slice(2)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Content - Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Active Students", value: "500+" },
                { label: "Completed Courses", value: "150+" },
                { label: "Course Completion", value: "94%" },
                { label: "Job Placements", value: "87%" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="cosmic-card text-center p-6 hover:border-secondary/60 transition-all"
                >
                  <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                    {stat.value}
                  </div>
                  <p className="text-sm text-foreground/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="container px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-gradient mb-6">
            Ready to Launch Your Web3 Career?
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto mb-8">
            Join Stuph Chain Web3 Academy and start your journey into blockchain,
            DeFi, and NFTs on Solana.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setVisible(true)}
              className="btn-glow px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all"
            >
              Connect Wallet to Start
            </button>
            <button className="btn-glow-secondary px-8 py-3 rounded-lg border border-secondary/50 bg-secondary/5 text-secondary font-semibold hover:bg-secondary/10 transition-all">
              View More Tracks
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center text-gradient mb-12">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: "What do I need to get started?",
                a: "A Solana wallet (Phantom) or Discord account. No prior blockchain experience required!",
              },
              {
                q: "How long are the courses?",
                a: "Each track is 12 weeks with flexible intensity levels (Low, Medium, High).",
              },
              {
                q: "What payment methods are accepted?",
                a: "DGM token (Solana) or Nigerian Naira (₦50,000) via Paystack.",
              },
              {
                q: "Are certificates valuable?",
                a: "Yes! NFT certificates are recognized across the Web3 ecosystem and aid H-1B sponsorship pathways.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="cosmic-card hover:border-secondary/60 transition-all"
              >
                <h3 className="text-lg font-semibold text-secondary mb-3">
                  {faq.q}
                </h3>
                <p className="text-foreground/70">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
