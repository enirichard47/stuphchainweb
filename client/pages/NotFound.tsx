import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex items-center justify-center px-4 pt-20">
      <div className="text-center max-w-lg">
        <h1 className="text-8xl md:text-9xl font-bold text-gradient mb-4">
          404
        </h1>
        <p className="text-2xl font-heading text-secondary mb-2">
          Lost in Cyberspace
        </p>
        <p className="text-foreground/70 mb-8">
          The page you're looking for doesn't exist or has been moved to another
          dimension in the Web3 cosmos.
        </p>
        <Link
          to="/"
          className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
