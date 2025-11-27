import { useState, useEffect } from "react";
import { storage, PlayerStats, calculateTotalXPForLevel, calculateXPForNextLevel } from "@/lib/storage";
import { toast } from "@/hooks/use-toast";

export const usePlayerStats = () => {
  const [stats, setStats] = useState<PlayerStats>(storage.getStats());

  useEffect(() => {
    storage.setStats(stats);
  }, [stats]);

  const addXP = (amount: number, source?: { type: "quest" | "habit" | "gate" | "streak" | "other"; description: string }) => {
    setStats((prev) => {
      const oldLevel = prev.level;
      const oldTotalXP = prev.totalXP;
      let newTotalXP = prev.totalXP + amount;
      let newLevel = prev.level;
      let newPoints = prev.availablePoints;
      let levelsGained = 0;

      // Prevent negative XP
      if (newTotalXP < 0) {
        newTotalXP = 0;
      }

      // Calculate new level based on total XP
      while (newTotalXP >= calculateTotalXPForLevel(newLevel + 1)) {
        newLevel += 1;
        newPoints += 5;
        levelsGained += 1;
      }

      // Show level up toasts
      if (levelsGained > 0) {
        toast({
          title: "🎉 LEVEL UP!",
          description: `You are now Level ${newLevel}! +${levelsGained * 5} Stat Points`,
          duration: 5000,
        });
      }

      // Log XP history
      if (source) {
        storage.addXPHistoryEntry({
          source: source.type,
          amount,
          description: source.description,
          levelsGained,
          oldLevel,
          newLevel,
          oldTotalXP,
          newTotalXP,
        });
      }

      return {
        ...prev,
        xp: newTotalXP - calculateTotalXPForLevel(newLevel), // Current progress toward next level
        totalXP: newTotalXP,
        level: newLevel,
        availablePoints: newPoints,
        rank: getRank(newLevel),
      };
    });
  };

  const addGold = (amount: number) => {
    setStats((prev) => ({ ...prev, gold: prev.gold + amount }));
  };

  const addCredits = (amount: number) => {
    setStats((prev) => ({ ...prev, credits: Math.max(0, prev.credits + amount) }));
  };

  const spendCredits = (amount: number): boolean => {
    if (stats.credits >= amount) {
      setStats((prev) => ({ ...prev, credits: prev.credits - amount }));
      return true;
    }
    return false;
  };

  const allocateStat = (stat: keyof PlayerStats, amount: number = 1) => {
    setStats((prev) => {
      if (prev.availablePoints < amount) return prev;
      return {
        ...prev,
        [stat]: (prev[stat] as number) + amount,
        availablePoints: prev.availablePoints - amount,
      };
    });
  };

  const getRank = (level: number): string => {
    if (level >= 100) return "S-Rank";
    if (level >= 75) return "A-Rank";
    if (level >= 50) return "B-Rank";
    if (level >= 25) return "C-Rank";
    if (level >= 10) return "D-Rank";
    return "E-Rank";
  };

  const getTotalPower = (): number => {
    return stats.strength + stats.agility + stats.intelligence + stats.vitality + stats.sense;
  };

  const getXPForNextLevel = (): number => {
    return calculateXPForNextLevel(stats.level);
  };

  const getCurrentLevelXP = (): number => {
    return stats.totalXP - calculateTotalXPForLevel(stats.level);
  };

  return {
    stats,
    addXP,
    addGold,
    addCredits,
    spendCredits,
    allocateStat,
    getTotalPower,
    getXPForNextLevel,
    getCurrentLevelXP,
  };
};
