// Card Frame definitions for shareable stats cards

export interface CardFrame {
  id: string;
  name: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";
  creditCost: number;
  unlocked: boolean;
  theme: "default" | "lightning" | "nature" | "cosmic" | "demon" | "ice" | "fire" | "royal";
  styles: {
    // Primary colors
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    // Border layers for 3D effect
    outerBorder: string;
    middleBorder: string;
    innerBorder: string;
    // Glow and effects
    glowColor: string;
    glowIntensity: number;
    // Corner style
    cornerStyle: "sharp" | "rounded" | "ornate" | "tech" | "organic";
    // Animation type
    animation?: "pulse" | "shimmer" | "lightning" | "particles" | "flames" | "stars" | "leaves";
    // Background overlay
    backgroundOverlay?: string;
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
    styles: {
      primaryColor: "hsl(186 100% 50%)",
      secondaryColor: "hsl(220 20% 20%)",
      accentColor: "hsl(186 100% 70%)",
      outerBorder: "linear-gradient(135deg, hsl(186 100% 50%), hsl(220 30% 30%), hsl(186 100% 50%))",
      middleBorder: "linear-gradient(135deg, hsl(220 30% 15%), hsl(220 30% 25%), hsl(220 30% 15%))",
      innerBorder: "linear-gradient(135deg, hsl(186 100% 40%), hsl(186 100% 20%), hsl(186 100% 40%))",
      glowColor: "hsl(186 100% 50%)",
      glowIntensity: 0.4,
      cornerStyle: "tech",
      animation: "pulse",
    },
  },
  {
    id: "lightning",
    name: "Storm Wrath",
    rarity: "Epic",
    creditCost: 400,
    unlocked: false,
    theme: "lightning",
    styles: {
      primaryColor: "hsl(200 100% 60%)",
      secondaryColor: "hsl(260 80% 40%)",
      accentColor: "hsl(50 100% 70%)",
      outerBorder: "linear-gradient(135deg, hsl(200 100% 60%), hsl(260 80% 50%), hsl(50 100% 60%), hsl(200 100% 60%))",
      middleBorder: "linear-gradient(135deg, hsl(260 60% 20%), hsl(220 40% 15%), hsl(260 60% 20%))",
      innerBorder: "linear-gradient(135deg, hsl(200 100% 50%), hsl(50 100% 50%), hsl(200 100% 50%))",
      glowColor: "hsl(200 100% 70%)",
      glowIntensity: 0.8,
      cornerStyle: "tech",
      animation: "lightning",
      backgroundOverlay: "radial-gradient(ellipse at 50% 0%, hsl(200 100% 60% / 0.3), transparent 50%)",
    },
  },
  {
    id: "nature",
    name: "Forest Spirit",
    rarity: "Rare",
    creditCost: 250,
    unlocked: false,
    theme: "nature",
    styles: {
      primaryColor: "hsl(120 60% 45%)",
      secondaryColor: "hsl(80 50% 30%)",
      accentColor: "hsl(50 80% 60%)",
      outerBorder: "linear-gradient(135deg, hsl(120 60% 45%), hsl(80 50% 35%), hsl(50 80% 50%), hsl(120 60% 45%))",
      middleBorder: "linear-gradient(135deg, hsl(80 40% 15%), hsl(120 30% 12%), hsl(80 40% 15%))",
      innerBorder: "linear-gradient(135deg, hsl(120 50% 35%), hsl(80 40% 25%), hsl(120 50% 35%))",
      glowColor: "hsl(120 60% 50%)",
      glowIntensity: 0.5,
      cornerStyle: "organic",
      animation: "leaves",
      backgroundOverlay: "radial-gradient(ellipse at 50% 100%, hsl(120 60% 30% / 0.3), transparent 60%)",
    },
  },
  {
    id: "cosmic",
    name: "Void Walker",
    rarity: "Legendary",
    creditCost: 600,
    unlocked: false,
    theme: "cosmic",
    styles: {
      primaryColor: "hsl(270 80% 60%)",
      secondaryColor: "hsl(220 80% 30%)",
      accentColor: "hsl(300 100% 70%)",
      outerBorder: "linear-gradient(135deg, hsl(270 80% 60%), hsl(220 80% 50%), hsl(300 100% 60%), hsl(270 80% 60%))",
      middleBorder: "linear-gradient(135deg, hsl(260 60% 15%), hsl(220 60% 10%), hsl(260 60% 15%))",
      innerBorder: "linear-gradient(135deg, hsl(270 70% 50%), hsl(300 80% 50%), hsl(270 70% 50%))",
      glowColor: "hsl(270 80% 70%)",
      glowIntensity: 0.9,
      cornerStyle: "ornate",
      animation: "stars",
      backgroundOverlay: "radial-gradient(circle at 30% 20%, hsl(300 100% 50% / 0.2), transparent 30%), radial-gradient(circle at 70% 80%, hsl(270 80% 60% / 0.2), transparent 30%)",
    },
  },
  {
    id: "demon",
    name: "Abyssal Lord",
    rarity: "Mythic",
    creditCost: 1000,
    unlocked: false,
    theme: "demon",
    styles: {
      primaryColor: "hsl(0 90% 50%)",
      secondaryColor: "hsl(0 80% 20%)",
      accentColor: "hsl(30 100% 50%)",
      outerBorder: "linear-gradient(135deg, hsl(0 90% 50%), hsl(0 80% 30%), hsl(30 100% 50%), hsl(0 90% 50%))",
      middleBorder: "linear-gradient(135deg, hsl(0 60% 10%), hsl(0 40% 8%), hsl(0 60% 10%))",
      innerBorder: "linear-gradient(135deg, hsl(0 80% 40%), hsl(30 90% 40%), hsl(0 80% 40%))",
      glowColor: "hsl(0 90% 50%)",
      glowIntensity: 1.0,
      cornerStyle: "ornate",
      animation: "flames",
      backgroundOverlay: "radial-gradient(ellipse at 50% 100%, hsl(0 90% 40% / 0.4), transparent 50%), radial-gradient(ellipse at 50% 0%, hsl(30 100% 40% / 0.2), transparent 40%)",
    },
  },
  {
    id: "ice",
    name: "Frozen Monarch",
    rarity: "Epic",
    creditCost: 350,
    unlocked: false,
    theme: "ice",
    styles: {
      primaryColor: "hsl(190 90% 60%)",
      secondaryColor: "hsl(210 60% 40%)",
      accentColor: "hsl(180 100% 90%)",
      outerBorder: "linear-gradient(135deg, hsl(190 90% 60%), hsl(210 70% 50%), hsl(180 100% 80%), hsl(190 90% 60%))",
      middleBorder: "linear-gradient(135deg, hsl(210 50% 20%), hsl(220 40% 15%), hsl(210 50% 20%))",
      innerBorder: "linear-gradient(135deg, hsl(190 80% 50%), hsl(180 90% 70%), hsl(190 80% 50%))",
      glowColor: "hsl(190 90% 70%)",
      glowIntensity: 0.7,
      cornerStyle: "sharp",
      animation: "shimmer",
      backgroundOverlay: "linear-gradient(180deg, hsl(190 90% 60% / 0.1), transparent 30%, hsl(180 100% 80% / 0.1))",
    },
  },
  {
    id: "fire",
    name: "Inferno Beast",
    rarity: "Rare",
    creditCost: 300,
    unlocked: false,
    theme: "fire",
    styles: {
      primaryColor: "hsl(25 100% 55%)",
      secondaryColor: "hsl(0 80% 40%)",
      accentColor: "hsl(45 100% 60%)",
      outerBorder: "linear-gradient(135deg, hsl(25 100% 55%), hsl(0 80% 45%), hsl(45 100% 55%), hsl(25 100% 55%))",
      middleBorder: "linear-gradient(135deg, hsl(0 50% 15%), hsl(25 40% 12%), hsl(0 50% 15%))",
      innerBorder: "linear-gradient(135deg, hsl(25 90% 45%), hsl(45 90% 50%), hsl(25 90% 45%))",
      glowColor: "hsl(25 100% 55%)",
      glowIntensity: 0.7,
      cornerStyle: "sharp",
      animation: "flames",
      backgroundOverlay: "radial-gradient(ellipse at 50% 100%, hsl(25 100% 50% / 0.3), transparent 50%)",
    },
  },
  {
    id: "royal",
    name: "Divine Emperor",
    rarity: "Legendary",
    creditCost: 750,
    unlocked: false,
    theme: "royal",
    styles: {
      primaryColor: "hsl(45 100% 55%)",
      secondaryColor: "hsl(270 50% 30%)",
      accentColor: "hsl(45 100% 80%)",
      outerBorder: "linear-gradient(135deg, hsl(45 100% 55%), hsl(35 80% 45%), hsl(45 100% 70%), hsl(45 100% 55%))",
      middleBorder: "linear-gradient(135deg, hsl(270 40% 15%), hsl(260 30% 12%), hsl(270 40% 15%))",
      innerBorder: "linear-gradient(135deg, hsl(45 90% 45%), hsl(35 70% 40%), hsl(45 90% 45%))",
      glowColor: "hsl(45 100% 60%)",
      glowIntensity: 0.8,
      cornerStyle: "ornate",
      animation: "shimmer",
      backgroundOverlay: "radial-gradient(circle at 50% 50%, hsl(45 100% 50% / 0.15), transparent 60%)",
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
