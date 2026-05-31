export type PersonalityKey =
  | "bold-adventurer"
  | "cozy-classic"
  | "sweet-enthusiast"
  | "night-owl";

export type Personality = {
  key: PersonalityKey;
  name: string;
  coffee: string;
  tagline: string;
  image: string;
  icon: string;
};

export const personalities: Record<PersonalityKey, Personality> = {
  "bold-adventurer": {
    key: "bold-adventurer",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity.",
    image: "/bold-adventurer.jpg",
    icon: "⚡",
  },
  "cozy-classic": {
    key: "cozy-classic",
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup.",
    image: "/cozy-classic.jpg",
    icon: "☕",
  },
  "sweet-enthusiast": {
    key: "sweet-enthusiast",
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter.",
    image: "/sweet-enthusiast.jpg",
    icon: "🥐",
  },
  "night-owl": {
    key: "night-owl",
    name: "Night Owl",
    coffee: "Red Eye",
    tagline: "Sleep is optional.",
    image: "/night-owl.jpg",
    icon: "🌙",
  },
};

export type Answer = {
  text: string;
  personality: PersonalityKey;
};

export type Question = {
  text: string;
  answers: Answer[];
};

export const questions: Question[] = [
  {
    text: "How do you start your morning?",
    answers: [
      { text: "Pre-dawn workout, hit the ground running", personality: "bold-adventurer" },
      { text: "Slow coffee, podcast in the background", personality: "cozy-classic" },
      { text: "Cinnamon roll and a sugary latte", personality: "sweet-enthusiast" },
      { text: "I was already awake", personality: "night-owl" },
    ],
  },
  {
    text: "It's Saturday night. Where are you?",
    answers: [
      { text: "Hiking up to catch the sunrise from a peak", personality: "bold-adventurer" },
      { text: "On the couch with a book and a blanket", personality: "cozy-classic" },
      { text: "At a dessert bar trying every menu item", personality: "sweet-enthusiast" },
      { text: "Just hitting my creative stride at midnight", personality: "night-owl" },
    ],
  },
  {
    text: "Your ideal vacation?",
    answers: [
      { text: "Backpacking through somewhere remote", personality: "bold-adventurer" },
      { text: "A cottage with a fireplace and zero schedule", personality: "cozy-classic" },
      { text: "Food tour through Paris, Tokyo, or Mexico City", personality: "sweet-enthusiast" },
      { text: "Vegas or a city that doesn't sleep", personality: "night-owl" },
    ],
  },
  {
    text: "Pick your weekend breakfast:",
    answers: [
      { text: "Black coffee and a protein-heavy plate", personality: "bold-adventurer" },
      { text: "A homemade omelet, slowly enjoyed", personality: "cozy-classic" },
      { text: "Stack of pancakes with maple syrup and whipped cream", personality: "sweet-enthusiast" },
      { text: "Cold leftover pizza at 11am", personality: "night-owl" },
    ],
  },
  {
    text: "What's your relationship with sleep?",
    answers: [
      { text: "Up early, in bed early — discipline is freedom", personality: "bold-adventurer" },
      { text: "A solid 8 hours, with a wind-down routine", personality: "cozy-classic" },
      { text: "I love a long lazy sleep-in", personality: "sweet-enthusiast" },
      { text: "Sleep is something I do when the work is done", personality: "night-owl" },
    ],
  },
];
