export interface Planet {
  id: string;
  name: string;
  description: string;
  distanceFromSun: string;
  diameter: string;
  atmosphere: string;
  moons: number;
  orbitalPeriod: string;
  dayLength: string;
  facts: string[];
  color: string;
  size: number;
  orbitRadius: number;
  orbitSpeed: number;
}

export const planets: Planet[] = [
  {
    id: "mercury",
    name: "Mercury",
    description: "The smallest planet in our solar system and closest to the Sun.",
    distanceFromSun: "57.9 million km",
    diameter: "4,879 km",
    atmosphere: "Minimal - traces of oxygen, sodium, hydrogen",
    moons: 0,
    orbitalPeriod: "88 Earth days",
    dayLength: "59 Earth days",
    facts: [
      "Mercury has no atmosphere to retain heat, so temperatures vary from -180°C to 430°C",
      "A year on Mercury is just 88 Earth days",
      "Mercury has ice in permanently shadowed craters at its poles"
    ],
    color: "#8B8B8B",
    size: 0.15,
    orbitRadius: 4,
    orbitSpeed: 0.8
  },
  {
    id: "venus",
    name: "Venus",
    description: "The hottest planet in our solar system with a thick, toxic atmosphere.",
    distanceFromSun: "108.2 million km",
    diameter: "12,104 km",
    atmosphere: "Thick CO2 atmosphere with sulfuric acid clouds",
    moons: 0,
    orbitalPeriod: "225 Earth days",
    dayLength: "243 Earth days",
    facts: [
      "Venus rotates backwards compared to most planets",
      "Surface temperature is hot enough to melt lead (465°C)",
      "A day on Venus is longer than its year"
    ],
    color: "#E6C229",
    size: 0.25,
    orbitRadius: 6,
    orbitSpeed: 0.6
  },
  {
    id: "earth",
    name: "Earth",
    description: "Our home planet and the only known world with life.",
    distanceFromSun: "149.6 million km",
    diameter: "12,742 km",
    atmosphere: "Nitrogen (78%), Oxygen (21%), Argon and others",
    moons: 1,
    orbitalPeriod: "365.25 days",
    dayLength: "24 hours",
    facts: [
      "Earth is the only planet not named after a god",
      "70% of Earth's surface is covered by water",
      "Earth's magnetic field protects us from solar radiation"
    ],
    color: "#4A90D9",
    size: 0.26,
    orbitRadius: 8,
    orbitSpeed: 0.5
  },
  {
    id: "mars",
    name: "Mars",
    description: "The Red Planet, home to the largest volcano in the solar system.",
    distanceFromSun: "227.9 million km",
    diameter: "6,779 km",
    atmosphere: "Thin CO2 atmosphere (about 1% of Earth's)",
    moons: 2,
    orbitalPeriod: "687 Earth days",
    dayLength: "24.6 hours",
    facts: [
      "Mars has the largest volcano in the solar system - Olympus Mons",
      "Mars appears red due to iron oxide (rust) on its surface",
      "Mars has polar ice caps made of water and CO2 ice"
    ],
    color: "#E27B58",
    size: 0.2,
    orbitRadius: 10,
    orbitSpeed: 0.4
  },
  {
    id: "jupiter",
    name: "Jupiter",
    description: "The largest planet, a gas giant with a famous Great Red Spot.",
    distanceFromSun: "778.5 million km",
    diameter: "139,820 km",
    atmosphere: "Hydrogen and helium with ammonia clouds",
    moons: 95,
    orbitalPeriod: "11.9 Earth years",
    dayLength: "9.9 hours",
    facts: [
      "Jupiter's Great Red Spot is a storm larger than Earth",
      "Jupiter has the shortest day of all planets",
      "Jupiter acts as a cosmic vacuum cleaner, absorbing space debris"
    ],
    color: "#C9A66B",
    size: 0.6,
    orbitRadius: 14,
    orbitSpeed: 0.25
  },
  {
    id: "saturn",
    name: "Saturn",
    description: "Famous for its beautiful ring system made of ice and rock.",
    distanceFromSun: "1.4 billion km",
    diameter: "116,460 km",
    atmosphere: "Hydrogen and helium",
    moons: 146,
    orbitalPeriod: "29.4 Earth years",
    dayLength: "10.7 hours",
    facts: [
      "Saturn's rings are mostly ice particles with some rock",
      "Saturn is less dense than water - it would float!",
      "Saturn has more moons than any other planet"
    ],
    color: "#E8D4A8",
    size: 0.52,
    orbitRadius: 18,
    orbitSpeed: 0.18
  },
  {
    id: "uranus",
    name: "Uranus",
    description: "An ice giant that rotates on its side.",
    distanceFromSun: "2.9 billion km",
    diameter: "50,724 km",
    atmosphere: "Hydrogen, helium, and methane (gives blue color)",
    moons: 28,
    orbitalPeriod: "84 Earth years",
    dayLength: "17.2 hours",
    facts: [
      "Uranus rotates on its side at a 98-degree angle",
      "It's the coldest planetary atmosphere (-224°C)",
      "Uranus was the first planet discovered with a telescope"
    ],
    color: "#7FDBDB",
    size: 0.38,
    orbitRadius: 22,
    orbitSpeed: 0.12
  },
  {
    id: "neptune",
    name: "Neptune",
    description: "The windiest planet with supersonic storms.",
    distanceFromSun: "4.5 billion km",
    diameter: "49,244 km",
    atmosphere: "Hydrogen, helium, and methane",
    moons: 16,
    orbitalPeriod: "165 Earth years",
    dayLength: "16.1 hours",
    facts: [
      "Neptune has the strongest winds in the solar system (2,100 km/h)",
      "Neptune was discovered through mathematical predictions",
      "Its moon Triton orbits backwards"
    ],
    color: "#4B70DD",
    size: 0.36,
    orbitRadius: 26,
    orbitSpeed: 0.08
  }
];

export const sun = {
  name: "Sun",
  description: "The star at the center of our solar system.",
  diameter: "1.4 million km",
  temperature: "5,500°C (surface), 15 million°C (core)",
  age: "4.6 billion years",
  facts: [
    "The Sun contains 99.86% of the mass in the solar system",
    "Light from the Sun takes 8 minutes to reach Earth",
    "About 1 million Earths could fit inside the Sun"
  ],
  color: "#FDB813"
};
