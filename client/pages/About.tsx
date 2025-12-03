export default function About() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-20 pb-12">
      <div className="container px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-gradient mb-8">
            About Stuph Chain
          </h1>

          <div className="prose prose-invert max-w-none space-y-6">
            <section className="cosmic-card">
              <h2 className="text-2xl font-bold text-secondary mb-4">
                Our Mission
              </h2>
              <p className="text-foreground/80">
                Stuph Chain Web3 Academy is dedicated to democratizing blockchain
                education across Africa while maintaining world-class standards.
                We bridge the gap between traditional education and the rapidly
                evolving Web3 ecosystem.
              </p>
            </section>

            <section className="cosmic-card">
              <h2 className="text-2xl font-bold text-secondary mb-4">
                Why Web3 Education?
              </h2>
              <p className="text-foreground/80">
                The Web3 revolution is reshaping finance, identity, and ownership.
                We empower African developers, marketers, and entrepreneurs to
                lead this transformation with cutting-edge skills on Solana.
              </p>
            </section>

            <section className="cosmic-card">
              <h2 className="text-2xl font-bold text-secondary mb-4">
                Solana Ecosystem Focus
              </h2>
              <p className="text-foreground/80">
                Solana's speed, efficiency, and low costs make it the perfect
                platform for scalable Web3 applications. We focus on Solana
                because it represents the future of blockchain technology.
              </p>
            </section>

            <section className="cosmic-card">
              <h2 className="text-2xl font-bold text-secondary mb-4">
                H-1B Visa Sponsorship
              </h2>
              <p className="text-foreground/80">
                We are committed to preparing students for global opportunities.
                Our curriculum is designed with H-1B visa sponsorship pathways
                in mind, helping talented developers transition to international
                roles.
              </p>
            </section>

            <section className="cosmic-card">
              <h2 className="text-2xl font-bold text-secondary mb-4">
                Legal & Compliance
              </h2>
              <p className="text-foreground/80">
                Stuph Chain Web3 Academy is a Delaware LLC operating under
                Nigerian Data Protection Commission (NDPC) regulations. We
                maintain the highest standards of data privacy, security, and
                legal compliance.
              </p>
            </section>

            <section className="cosmic-card">
              <h2 className="text-2xl font-bold text-secondary mb-4">
                Our Instructors
              </h2>
              <p className="text-foreground/80">
                Our team consists of experienced blockchain developers, smart
                contract auditors, DeFi strategists, and Web3 marketers who are
                actively working in the industry. All courses are taught by
                practitioners, not theory-only educators.
              </p>
            </section>

            <section className="cosmic-card">
              <h2 className="text-2xl font-bold text-secondary mb-4">
                Community & Support
              </h2>
              <p className="text-foreground/80">
                Join a thriving community of Web3 learners, builders, and
                innovators. Our Discord server provides 24/7 support, weekly
                general assemblies, and networking opportunities with industry
                leaders.
              </p>
            </section>
          </div>

          {/* Contact */}
          <div className="mt-12 cosmic-card text-center">
            <h2 className="text-2xl font-bold text-secondary mb-4">
              Get in Touch
            </h2>
            <p className="text-foreground/80 mb-6">
              Have questions about our programs? We'd love to hear from you!
            </p>
            <a
              href="mailto:hello@stuphchain.com.ng"
              className="btn-glow px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all inline-block"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
