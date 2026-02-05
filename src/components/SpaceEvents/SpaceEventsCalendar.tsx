import { format, parseISO, isAfter, isBefore, addMonths } from "date-fns";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock } from "lucide-react";
import { spaceEvents, getEventTypeIcon, type SpaceEvent } from "@/data/spaceEvents";
import { Badge } from "@/components/ui/badge";

export function SpaceEventsCalendar() {
  const now = new Date();
  const threeMonthsLater = addMonths(now, 6);

  // Filter and sort upcoming events
  const upcomingEvents = spaceEvents
    .filter((event) => {
      const eventDate = parseISO(event.date);
      return isAfter(eventDate, now) || format(eventDate, "yyyy-MM-dd") === format(now, "yyyy-MM-dd");
    })
    .filter((event) => isBefore(parseISO(event.date), threeMonthsLater))
    .sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime());

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-glow mb-4">
            Space Events Calendar
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Mark your calendar for upcoming cosmic events. From meteor showers to rocket launches,
            never miss a moment in space exploration.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>

        {upcomingEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No upcoming events in the next 6 months.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function EventCard({ event, index }: { event: SpaceEvent; index: number }) {
  const eventDate = parseISO(event.date);
  const icon = getEventTypeIcon(event.type);

  const getBadgeVariant = (type: SpaceEvent["type"]) => {
    switch (type) {
      case "meteor-shower":
        return "default";
      case "eclipse":
        return "secondary";
      case "rocket-launch":
        return "outline";
      default:
        return "default";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass glass-hover rounded-2xl p-6 group cursor-pointer transition-all duration-300 hover:glow-primary"
    >
      {/* Event Type Badge */}
      <div className="flex items-center justify-between mb-4">
        <Badge variant={getBadgeVariant(event.type)} className="font-medium">
          {icon} {event.type.replace("-", " ")}
        </Badge>
        <div className="text-2xl">{icon}</div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {event.title}
      </h3>

      {/* Date */}
      <div className="flex items-center gap-2 text-primary mb-3">
        <Calendar className="h-4 w-4" />
        <span className="font-medium">{format(eventDate, "MMMM d, yyyy")}</span>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4">{event.description}</p>

      {/* Visibility */}
      <div className="flex items-start gap-2 text-sm text-muted-foreground border-t border-border/50 pt-4">
        <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
        <span>{event.visibility}</span>
      </div>
    </motion.div>
  );
}
