import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletButton } from "./WalletButton";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { publicKey } = useWallet();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold text-gradient">
            Stuph Chain
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
          >
            About
          </Link>
          <Link
            to="/store"
            className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
          >
            Store
          </Link>
        </nav>

        {/* Wallet Info / Connect Button */}
        <div className="hidden md:flex items-center gap-4">
          {publicKey ? (
            <Link to="/dashboard">
              <div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-primary/30 bg-primary/5 cursor-pointer hover:border-primary/60 transition-colors">
                <span className="text-sm text-primary font-mono">
                  {formatAddress(publicKey.toString())}
                </span>
              </div>
            </Link>
          ) : (
            <WalletButton className="btn-glow px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors">
              Connect Wallet
            </WalletButton>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-primary/20 bg-background/95 backdrop-blur-sm">
          <nav className="flex flex-col p-4 gap-4">
            <Link
              to="/"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/store"
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Store
            </Link>
            <div className="pt-4 border-t border-primary/20">
              {publicKey ? (
                <Link to="/dashboard">
                  <div
                    className="flex flex-col gap-2 px-3 py-2 rounded-lg border border-primary/30 bg-primary/5 cursor-pointer hover:border-primary/60 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="text-sm text-primary font-mono">
                      {formatAddress(publicKey.toString())}
                    </span>
                  </div>
                </Link>
              ) : (
                <WalletButton
                  className="w-full btn-glow px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
                  onClose={() => setMobileMenuOpen(false)}
                >
                  Connect Wallet
                </WalletButton>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
