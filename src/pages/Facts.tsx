import { motion } from "framer-motion";
import { CosmicFactsFeed } from "@/components/CosmicFacts/CosmicFactsFeed";
import { Sparkles } from "lucide-react";

const Facts = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0 bg-space-gradient" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(185_100%_50%_/_0.15)_0%,_transparent_60%)]" />

        <div className="relative z-10 container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm text-muted-foreground">
              Expand Your Knowledge
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            <span className="text-foreground">Cosmic</span>{" "}
            <span className="text-glow-accent text-accent">Facts</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Discover mind-blowing facts about space, stars, and the universe.
            Share your own cosmic knowledge with fellow space enthusiasts!
          </motion.p>
        </div>
      </section>

      {/* Facts Feed */}
      <section className="relative">
        <div className="absolute inset-0 bg-space-gradient" />
        <div className="relative z-10">
          <CosmicFactsFeed />
        </div>
      </section>
    </div>
  );
};

export default Facts;
