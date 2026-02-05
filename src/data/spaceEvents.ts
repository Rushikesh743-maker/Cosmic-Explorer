export interface SpaceEvent {
  id: string;
  title: string;
  date: string;
  type: "meteor-shower" | "eclipse" | "rocket-launch" | "conjunction" | "other";
  description: string;
  visibility: string;
}

export const spaceEvents: SpaceEvent[] = [
  {
    id: "1",
    title: "Lyrid Meteor Shower Peak",
    date: "2026-04-22",
    type: "meteor-shower",
    description: "One of the oldest known meteor showers. Expect up to 20 meteors per hour at peak.",
    visibility: "Best viewed in Northern Hemisphere after midnight"
  },
  {
    id: "2",
    title: "Total Lunar Eclipse",
    date: "2026-03-03",
    type: "eclipse",
    description: "The Moon will pass through Earth's shadow, creating a 'Blood Moon' effect.",
    visibility: "Visible from Americas, Europe, and Africa"
  },
  {
    id: "3",
    title: "SpaceX Starship Launch",
    date: "2026-02-15",
    type: "rocket-launch",
    description: "Next-generation fully reusable spacecraft test flight.",
    visibility: "Live stream available worldwide"
  },
  {
    id: "4",
    title: "Eta Aquariid Meteor Shower",
    date: "2026-05-06",
    type: "meteor-shower",
    description: "Debris from Halley's Comet creates up to 50 meteors per hour.",
    visibility: "Best viewed from Southern Hemisphere"
  },
  {
    id: "5",
    title: "Annular Solar Eclipse",
    date: "2026-02-17",
    type: "eclipse",
    description: "The Moon will create a 'ring of fire' around the Sun.",
    visibility: "Visible from Antarctica and southern South America"
  },
  {
    id: "6",
    title: "Jupiter-Saturn Conjunction",
    date: "2026-08-12",
    type: "conjunction",
    description: "Jupiter and Saturn will appear very close together in the night sky.",
    visibility: "Visible worldwide after sunset"
  },
  {
    id: "7",
    title: "Perseid Meteor Shower",
    date: "2026-08-12",
    type: "meteor-shower",
    description: "One of the best meteor showers of the year with up to 100 meteors per hour.",
    visibility: "Best viewed from Northern Hemisphere"
  },
  {
    id: "8",
    title: "Partial Solar Eclipse",
    date: "2026-08-12",
    type: "eclipse",
    description: "The Moon will partially cover the Sun.",
    visibility: "Visible from North America and Greenland"
  },
  {
    id: "9",
    title: "Artemis III Moon Landing",
    date: "2026-09-15",
    type: "rocket-launch",
    description: "Historic crewed lunar landing mission to the Moon's south pole.",
    visibility: "Live coverage worldwide"
  },
  {
    id: "10",
    title: "Geminid Meteor Shower",
    date: "2026-12-14",
    type: "meteor-shower",
    description: "One of the best and most reliable annual meteor showers.",
    visibility: "Visible from both hemispheres"
  }
];

export const getEventTypeIcon = (type: SpaceEvent["type"]) => {
  switch (type) {
    case "meteor-shower":
      return "✨";
    case "eclipse":
      return "🌑";
    case "rocket-launch":
      return "🚀";
    case "conjunction":
      return "🪐";
    default:
      return "⭐";
  }
};

export const getEventTypeColor = (type: SpaceEvent["type"]) => {
  switch (type) {
    case "meteor-shower":
      return "primary";
    case "eclipse":
      return "secondary";
    case "rocket-launch":
      return "accent";
    case "conjunction":
      return "muted";
    default:
      return "primary";
  }
};
