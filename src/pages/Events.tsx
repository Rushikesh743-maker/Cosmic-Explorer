import { motion } from "framer-motion";
import { SpaceEventsCalendar } from "@/components/SpaceEvents/SpaceEventsCalendar";
import { Calendar } from "lucide-react";

const Events = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-16 px-4">
        <div className="absolute inset-0 bg-space-gradient" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(270_40%_15%_/_0.4)_0%,_transparent_60%)]" />

        <div className="relative z-10 container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
          >
            <Calendar className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              Upcoming Cosmic Events
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            <span className="text-foreground">Space Events</span>{" "}
            <span className="text-glow text-primary">Calendar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Never miss a celestial event. From meteor showers lighting up the sky to historic rocket launches,
            stay informed about the universe's most spectacular moments.
          </motion.p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="relative">
        <div className="absolute inset-0 bg-space-gradient" />
        <div className="relative z-10">
          <SpaceEventsCalendar />
        </div>
      </section>
    </div>
  );
};

export default Events;
