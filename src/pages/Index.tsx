import { motion } from "framer-motion";
import { SolarSystem3D } from "@/components/SolarSystem/SolarSystem3D";
import { SpaceEventsCalendar } from "@/components/SpaceEvents/SpaceEventsCalendar";
import { CosmicFactsFeed } from "@/components/CosmicFacts/CosmicFactsFeed";
import { ChevronDown } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-space-gradient" />
        <div className="absolute inset-0 bg-cosmic-glow opacity-30" />

        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col pt-20">
          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center px-4 py-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4">
              <span className="text-foreground">Explore the</span>{" "}
              <span className="text-glow text-primary">Cosmos</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Journey through our solar system. Click on any planet to discover
              fascinating details about our celestial neighbors.
            </p>
          </motion.div>

          {/* 3D Solar System */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="flex-1"
          >
            <SolarSystem3D />
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="flex flex-col items-center text-muted-foreground"
            >
              <span className="text-sm mb-2">Scroll to explore more</span>
              <ChevronDown className="h-5 w-5" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Space Events Section */}
      <section className="relative bg-space-gradient">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(270_40%_15%_/_0.3)_0%,_transparent_50%)]" />
        <div className="relative z-10">
          <SpaceEventsCalendar />
        </div>
      </section>

      {/* Cosmic Facts Section */}
      <section className="relative bg-space-gradient">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(185_100%_50%_/_0.1)_0%,_transparent_50%)]" />
        <div className="relative z-10">
          <CosmicFactsFeed />
        </div>
      </section>
    </div>
  );
};

export default Index;
