// Card Frame definitions for shareable stats cards

export interface CardFrame {
  id: string;
  name: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";
  creditCost: number;
  unlocked: boolean;
  styles: {
    borderGradient: string;
    glowColor: string;
    glowIntensity: number;
    patternOpacity: number;
    cornerStyle: "sharp" | "rounded" | "ornate" | "geometric";
    animation?: "pulse" | "shimmer" | "glow" | "particles" | "holographic";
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
    styles: {
      borderGradient: "from-primary via-secondary to-primary",
      glowColor: "hsl(var(--primary))",
      glowIntensity: 0.4,
      patternOpacity: 0.05,
      cornerStyle: "sharp",
      animation: "pulse",
    },
  },
  {
    id: "shadow",
    name: "Shadow Monarch",
    rarity: "Legendary",
    creditCost: 500,
    unlocked: false,
    styles: {
      borderGradient: "from-purple-900 via-purple-500 to-purple-900",
      glowColor: "hsl(270 70% 60%)",
      glowIntensity: 0.8,
      patternOpacity: 0.1,
      cornerStyle: "ornate",
      animation: "particles",
      backgroundOverlay: "radial-gradient(circle at 50% 50%, rgba(138, 43, 226, 0.2), transparent)",
    },
  },
  {
    id: "ice",
    name: "Frozen Fortress",
    rarity: "Epic",
    creditCost: 300,
    unlocked: false,
    styles: {
      borderGradient: "from-cyan-400 via-blue-300 to-cyan-400",
      glowColor: "hsl(190 90% 60%)",
      glowIntensity: 0.6,
      patternOpacity: 0.08,
      cornerStyle: "geometric",
      animation: "shimmer",
      backgroundOverlay: "linear-gradient(135deg, rgba(0, 255, 255, 0.1), rgba(0, 150, 255, 0.1))",
    },
  },
  {
    id: "fire",
    name: "Inferno Blaze",
    rarity: "Epic",
    creditCost: 300,
    unlocked: false,
    styles: {
      borderGradient: "from-orange-600 via-red-500 to-orange-600",
      glowColor: "hsl(15 100% 50%)",
      glowIntensity: 0.7,
      patternOpacity: 0.12,
      cornerStyle: "sharp",
      animation: "glow",
      backgroundOverlay: "radial-gradient(circle at 50% 50%, rgba(255, 69, 0, 0.2), transparent)",
    },
  },
  {
    id: "celestial",
    name: "Celestial Divine",
    rarity: "Mythic",
    creditCost: 1000,
    unlocked: false,
    styles: {
      borderGradient: "from-yellow-300 via-pink-300 to-purple-400",
      glowColor: "hsl(45 100% 70%)",
      glowIntensity: 1.0,
      patternOpacity: 0.15,
      cornerStyle: "ornate",
      animation: "holographic",
      backgroundOverlay: "conic-gradient(from 0deg, rgba(255, 215, 0, 0.2), rgba(255, 105, 180, 0.2), rgba(138, 43, 226, 0.2), rgba(255, 215, 0, 0.2))",
    },
  },
  {
    id: "emerald",
    name: "Emerald Guardian",
    rarity: "Rare",
    creditCost: 150,
    unlocked: false,
    styles: {
      borderGradient: "from-emerald-600 via-green-400 to-emerald-600",
      glowColor: "hsl(160 90% 50%)",
      glowIntensity: 0.5,
      patternOpacity: 0.07,
      cornerStyle: "rounded",
      animation: "pulse",
      backgroundOverlay: "linear-gradient(135deg, rgba(16, 185, 129, 0.15), transparent)",
    },
  },
  {
    id: "blood",
    name: "Blood Reaper",
    rarity: "Legendary",
    creditCost: 500,
    unlocked: false,
    styles: {
      borderGradient: "from-red-900 via-red-600 to-red-900",
      glowColor: "hsl(0 80% 40%)",
      glowIntensity: 0.8,
      patternOpacity: 0.1,
      cornerStyle: "sharp",
      animation: "glow",
      backgroundOverlay: "radial-gradient(circle at 30% 30%, rgba(139, 0, 0, 0.3), transparent)",
    },
  },
  {
    id: "electric",
    name: "Storm Caller",
    rarity: "Rare",
    creditCost: 200,
    unlocked: false,
    styles: {
      borderGradient: "from-yellow-400 via-blue-400 to-yellow-400",
      glowColor: "hsl(55 100% 60%)",
      glowIntensity: 0.7,
      patternOpacity: 0.1,
      cornerStyle: "geometric",
      animation: "shimmer",
      backgroundOverlay: "linear-gradient(90deg, rgba(255, 255, 0, 0.1), rgba(0, 100, 255, 0.1), rgba(255, 255, 0, 0.1))",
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
