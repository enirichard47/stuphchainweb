import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { WalletButton } from "./WalletButton";

interface HeroProps {
  onExplore?: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const stars: Array<{
      x: number;
      y: number;
      radius: number;
      opacity: number;
      velocityY: number;
    }> = [];

    for (let i = 0; i < 100; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random() * 0.5 + 0.3,
        velocityY: Math.random() * 0.3 - 0.15,
      });
    }

    const animate = () => {
      ctx.fillStyle = "rgba(13, 0, 26, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        star.y += star.velocityY;
        if (star.y > canvas.height) star.y = 0;
        if (star.y < 0) star.y = canvas.height;

        const gradient = ctx.createRadialGradient(
          star.x,
          star.y,
          0,
          star.x,
          star.y,
          star.radius
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
        gradient.addColorStop(1, `rgba(139, 0, 255, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(
          star.x - star.radius,
          star.y - star.radius,
          star.radius * 2,
          star.radius * 2
        );
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />

      {/* Content */}
      <div className="relative z-10 container px-4 flex flex-col items-center justify-center text-center gap-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          <span className="text-sm text-primary font-medium">
            Coming April 15, 2025
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading neon-text max-w-4xl leading-tight">
          Stuph Chain Web3 Academy
        </h1>

        {/* Subheading */}
        <p className="text-base md:text-lg text-foreground/80 max-w-2xl leading-relaxed">
          Learn Blockchain, DeFi, NFTs & Smart Contracts on Solana. Earn NFT
          Certificates. Pay with DGM token or ₦aira.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <WalletButton className="group btn-glow px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-all inline-flex items-center justify-center gap-2">
            Connect Wallet to Enroll
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </WalletButton>
          <button
            onClick={onExplore}
            className="group btn-glow-secondary px-8 py-3 rounded-lg border border-secondary/50 bg-secondary/5 text-secondary font-semibold text-base hover:bg-secondary/10 transition-all inline-flex items-center justify-center gap-2"
          >
            Explore Tracks
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary/20">
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-2xl md:text-3xl font-bold text-secondary">6</h3>
            <p className="text-sm text-foreground/60">Learning Tracks</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-2xl md:text-3xl font-bold text-secondary">
              12
            </h3>
            <p className="text-sm text-foreground/60">Weeks Per Track</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-2xl md:text-3xl font-bold text-secondary">
              NFT
            </h3>
            <p className="text-sm text-foreground/60">Certificates</p>
          </div>
        </div>
      </div>
    </section>
  );
}
