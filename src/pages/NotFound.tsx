import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="absolute inset-0 bg-space-gradient" />
      <div className="absolute inset-0 bg-cosmic-glow opacity-20" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center max-w-md"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="text-8xl mb-8"
        >
          🚀
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-display font-bold text-primary text-glow mb-4">
          404
        </h1>

        <h2 className="text-2xl font-display font-semibold text-foreground mb-4">
          Lost in Space
        </h2>

        <p className="text-muted-foreground mb-8">
          The page you're looking for has drifted into a black hole. Let's get you back to familiar territory.
        </p>

        <Link to="/">
          <Button size="lg" className="glow-primary gap-2">
            <Home className="h-4 w-4" />
            Return to Earth
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
