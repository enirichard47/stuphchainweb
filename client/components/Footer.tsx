import { Link } from "react-router-dom";
import { Github, Twitter, Slack } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-primary/20 bg-gradient-to-t from-primary/5 to-background">
      <div className="container px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold text-gradient">Stuph Chain</h3>
            <p className="text-sm text-foreground/60">
              Cosmic Web3 Education on Solana – Launching April 15, 2025
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-foreground">Platform</h4>
            <Link
              to="/"
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              to="/store"
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              Store
            </Link>
          </div>

          {/* Community */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-foreground">Community</h4>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-secondary transition-colors"
            >
              Discord
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-secondary transition-colors"
            >
              Twitter/X
            </a>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-secondary transition-colors"
            >
              Telegram
            </a>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-foreground">Legal</h4>
            <a
              href="https://stuphchain.com.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              Main Site
            </a>
            <Link
              to="/privacy"
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              Privacy
            </Link>
            <p className="text-xs text-foreground/50">Delaware LLC</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-primary/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/60">
            © {currentYear} Stuph Chain Web3 Academy. All rights reserved.
          </p>
          <p className="text-sm text-foreground/60">
            Powered by Solana ♢ DGM token ♢ xAI Grok
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-secondary transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-secondary transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-secondary transition-colors"
            >
              <Slack className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
