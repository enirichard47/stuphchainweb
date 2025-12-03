import { ShoppingCart } from "lucide-react";

interface RecipeCard {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: string;
}

export default function Store() {
  const recipes: RecipeCard[] = [
    {
      id: "egusi",
      name: "Egusi Soup NFT",
      description: "Traditional West African melon seed soup recipe on-chain",
      price: "5 DGM",
      icon: "🍲",
    },
    {
      id: "pounded-yam",
      name: "Pounded Yam Recipe",
      description: "Authentic yam pounding technique and serving guide",
      price: "5 DGM",
      icon: "🥔",
    },
    {
      id: "jollof",
      name: "Jollof Rice Legacy",
      description: "Secret family recipe for the perfect Jollof rice",
      price: "5 DGM",
      icon: "🍚",
    },
    {
      id: "pepper-soup",
      name: "Pepper Soup Master",
      description: "Complete guide to making authentic African pepper soup",
      price: "5 DGM",
      icon: "🌶️",
    },
    {
      id: "garri",
      name: "Garri & Soup Combo",
      description: "Traditional garri preparation and pairing guide",
      price: "5 DGM",
      icon: "🥣",
    },
    {
      id: "akamu",
      name: "Akamu & Okazi Collection",
      description: "Okazi soup traditional preparation NFT pack",
      price: "5 DGM",
      icon: "🍲",
    },
    {
      id: "suya",
      name: "Suya Spice Secret",
      description: "Legendary street food recipe with authentic spice blend",
      price: "5 DGM",
      icon: "🍖️",
    },
    {
      id: "chin-chin",
      name: "Chin Chin Classic",
      description: "Crispy fried snack recipe passed down through generations",
      price: "5 DGM",
      icon: "🍪",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-20 pb-12">
      <div className="container px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-gradient mb-4">
            Calabar Kitchen Store
          </h1>
          <p className="text-lg text-foreground/70">
            Celebrate African culinary heritage with NFT recipe cards. Each NFT
            unlocks exclusive cooking guides, video tutorials, and community
            access to master chefs.
          </p>
        </div>

        {/* Filter & Sort (Placeholder) */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-primary/10 border border-primary/30 text-sm font-medium text-foreground hover:border-primary/60 transition-colors">
              All Recipes
            </button>
            <button className="px-4 py-2 rounded-lg bg-primary/5 border border-primary/20 text-sm font-medium text-foreground/70 hover:border-primary/30 transition-colors">
              Soups
            </button>
            <button className="px-4 py-2 rounded-lg bg-primary/5 border border-primary/20 text-sm font-medium text-foreground/70 hover:border-primary/30 transition-colors">
              Snacks
            </button>
          </div>
          <p className="text-sm text-foreground/60">
            Showing {recipes.length} recipes
          </p>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="cosmic-card group hover:border-secondary/60 hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all duration-300 flex flex-col"
            >
              {/* Icon */}
              <div className="text-6xl mb-4 group-hover:animate-float">
                {recipe.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-foreground group-hover:text-secondary transition-colors mb-2">
                {recipe.name}
              </h3>
              <p className="text-sm text-foreground/70 mb-4 flex-1">
                {recipe.description}
              </p>

              {/* Price & Button */}
              <div className="pt-4 border-t border-primary/20 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-accent">
                    {recipe.price}
                  </span>
                  <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded font-mono">
                    NFT
                  </span>
                </div>
                <button className="w-full btn-glow-secondary px-4 py-2 rounded-lg bg-secondary/10 text-secondary border border-secondary/50 font-semibold text-sm hover:bg-secondary/20 transition-all flex items-center justify-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Buy with DGM
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Section */}
        <div className="max-w-4xl mx-auto cosmic-card bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-accent/30 p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gradient mb-4">
            🌟 Calabar Kitchen Dogemeatpay
          </h2>
          <p className="text-foreground/80 mb-6">
            Coming soon: Full Calabar Kitchen integration with exclusive
            partnerships. Pre-order your recipe NFTs and get early access to
            premium culinary content.
          </p>
          <button className="btn-glow px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all">
            Notify Me When Available
          </button>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Exclusive Content",
              description:
                "Get video tutorials and cooking tips from African master chefs",
            },
            {
              title: "Community Access",
              description:
                "Join our Discord community of food lovers and blockchain enthusiasts",
            },
            {
              title: "Collectible Value",
              description:
                "Each NFT is collectible and tradeable on secondary markets",
            },
          ].map((item, idx) => (
            <div key={idx} className="cosmic-card">
              <h3 className="text-lg font-bold text-secondary mb-2">
                {item.title}
              </h3>
              <p className="text-foreground/70">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
