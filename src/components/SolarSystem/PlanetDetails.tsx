import { motion, AnimatePresence } from "framer-motion";
import { X, Globe, Compass, Wind, Moon, Clock, Calendar } from "lucide-react";
import type { Planet } from "@/data/planets";
import { Button } from "@/components/ui/button";

interface PlanetDetailsProps {
  planet: Planet | null;
  onClose: () => void;
}

export function PlanetDetails({ planet, onClose }: PlanetDetailsProps) {
  if (!planet) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        className="absolute top-4 right-4 w-80 md:w-96 glass rounded-2xl overflow-hidden"
      >
        {/* Header */}
        <div
          className="p-6 relative"
          style={{
            background: `linear-gradient(135deg, ${planet.color}33 0%, transparent 100%)`,
          }}
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 h-8 w-8 rounded-full"
          >
            <X className="h-4 w-4" />
          </Button>
          <div
            className="w-16 h-16 rounded-full mb-4"
            style={{
              backgroundColor: planet.color,
              boxShadow: `0 0 30px ${planet.color}66`,
            }}
          />
          <h2 className="text-2xl font-display font-bold text-foreground">
            {planet.name}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            {planet.description}
          </p>
        </div>

        {/* Stats */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <StatItem
              icon={<Compass className="h-4 w-4 text-primary" />}
              label="Distance from Sun"
              value={planet.distanceFromSun}
            />
            <StatItem
              icon={<Globe className="h-4 w-4 text-primary" />}
              label="Diameter"
              value={planet.diameter}
            />
            <StatItem
              icon={<Moon className="h-4 w-4 text-accent" />}
              label="Moons"
              value={planet.moons.toString()}
            />
            <StatItem
              icon={<Calendar className="h-4 w-4 text-accent" />}
              label="Orbital Period"
              value={planet.orbitalPeriod}
            />
            <StatItem
              icon={<Clock className="h-4 w-4 text-secondary" />}
              label="Day Length"
              value={planet.dayLength}
            />
            <StatItem
              icon={<Wind className="h-4 w-4 text-secondary" />}
              label="Atmosphere"
              value={planet.atmosphere.split(" - ")[0]}
            />
          </div>

          {/* Facts */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-primary mb-3">
              ✨ Interesting Facts
            </h3>
            <ul className="space-y-2">
              {planet.facts.map((fact, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30"
                >
                  {fact}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function StatItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}
