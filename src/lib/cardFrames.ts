// Card Frame definitions for shareable stats cards

// Frame image imports
import defaultFrame from "@/assets/frames/default-frame.png";
import fireFrame from "@/assets/frames/fire-frame.png";
import iceFrame from "@/assets/frames/ice-frame.png";
import lightningFrame from "@/assets/frames/lightning-frame.png";
import natureFrame from "@/assets/frames/nature-frame.png";
import cosmicFrame from "@/assets/frames/cosmic-frame.png";
import demonFrame from "@/assets/frames/demon-frame.png";
import royalFrame from "@/assets/frames/royal-frame.png";

export interface CardFrame {
  id: string;
  name: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";
  creditCost: number;
  unlocked: boolean;
  theme: "default" | "lightning" | "nature" | "cosmic" | "demon" | "ice" | "fire" | "royal";
  frameImage: string;
  styles: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    glowColor: string;
    glowIntensity: number;
  };
}

export const CARD_FRAMES: CardFrame[] = [
  {
    id: "default",
    name: "Hunter's Standard",
    rarity: "Common",
    creditCost: 0,
    unlocked: true,
    theme: "default",
    frameImage: defaultFrame,
    styles: {
      primaryColor: "hsl(186 100% 50%)",
      secondaryColor: "hsl(220 20% 20%)",
      accentColor: "hsl(186 100% 70%)",
      glowColor: "hsl(186 100% 50%)",
      glowIntensity: 0.4,
    },
  },
  {
    id: "lightning",
    name: "Storm Wrath",
    rarity: "Epic",
    creditCost: 400,
    unlocked: false,
    theme: "lightning",
    frameImage: lightningFrame,
    styles: {
      primaryColor: "hsl(200 100% 60%)",
      secondaryColor: "hsl(260 80% 40%)",
      accentColor: "hsl(50 100% 70%)",
      glowColor: "hsl(200 100% 70%)",
      glowIntensity: 0.8,
    },
  },
  {
    id: "nature",
    name: "Forest Spirit",
    rarity: "Rare",
    creditCost: 250,
    unlocked: false,
    theme: "nature",
    frameImage: natureFrame,
    styles: {
      primaryColor: "hsl(120 60% 45%)",
      secondaryColor: "hsl(80 50% 30%)",
      accentColor: "hsl(50 80% 60%)",
      glowColor: "hsl(120 60% 50%)",
      glowIntensity: 0.5,
    },
  },
  {
    id: "cosmic",
    name: "Void Walker",
    rarity: "Legendary",
    creditCost: 600,
    unlocked: false,
    theme: "cosmic",
    frameImage: cosmicFrame,
    styles: {
      primaryColor: "hsl(270 80% 60%)",
      secondaryColor: "hsl(220 80% 30%)",
      accentColor: "hsl(300 100% 70%)",
      glowColor: "hsl(270 80% 70%)",
      glowIntensity: 0.9,
    },
  },
  {
    id: "demon",
    name: "Abyssal Lord",
    rarity: "Mythic",
    creditCost: 1000,
    unlocked: false,
    theme: "demon",
    frameImage: demonFrame,
    styles: {
      primaryColor: "hsl(0 90% 50%)",
      secondaryColor: "hsl(0 80% 20%)",
      accentColor: "hsl(30 100% 50%)",
      glowColor: "hsl(0 90% 50%)",
      glowIntensity: 1.0,
    },
  },
  {
    id: "ice",
    name: "Frozen Monarch",
    rarity: "Epic",
    creditCost: 350,
    unlocked: false,
    theme: "ice",
    frameImage: iceFrame,
    styles: {
      primaryColor: "hsl(190 90% 60%)",
      secondaryColor: "hsl(210 60% 40%)",
      accentColor: "hsl(180 100% 90%)",
      glowColor: "hsl(190 90% 70%)",
      glowIntensity: 0.7,
    },
  },
  {
    id: "fire",
    name: "Inferno Beast",
    rarity: "Rare",
    creditCost: 300,
    unlocked: false,
    theme: "fire",
    frameImage: fireFrame,
    styles: {
      primaryColor: "hsl(25 100% 55%)",
      secondaryColor: "hsl(0 80% 40%)",
      accentColor: "hsl(45 100% 60%)",
      glowColor: "hsl(25 100% 55%)",
      glowIntensity: 0.7,
    },
  },
  {
    id: "royal",
    name: "Divine Emperor",
    rarity: "Legendary",
    creditCost: 750,
    unlocked: false,
    theme: "royal",
    frameImage: royalFrame,
    styles: {
      primaryColor: "hsl(45 100% 55%)",
      secondaryColor: "hsl(270 50% 30%)",
      accentColor: "hsl(45 100% 80%)",
      glowColor: "hsl(45 100% 60%)",
      glowIntensity: 0.8,
    },
  },
];

export const getRarityColor = (rarity: CardFrame["rarity"]): string => {
  switch (rarity) {
    case "Common": return "text-gray-400";
    case "Rare": return "text-blue-400";
    case "Epic": return "text-purple-400";
    case "Legendary": return "text-orange-400";
    case "Mythic": return "text-pink-400";
  }
};
