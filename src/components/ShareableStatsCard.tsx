import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { PlayerStats } from "@/lib/storage";
import { Download, Share2 } from "lucide-react";
import { StatsRadar } from "./StatsRadar";
import { toast } from "@/hooks/use-toast";
import html2canvas from "html2canvas";
import { useRef } from "react";

interface ShareableStatsCardProps {
  stats: PlayerStats;
}

const AVATAR_EMOJIS: Record<string, string> = {
  warrior: "⚔️",
  mage: "🔮",
  assassin: "🗡️",
  tank: "🛡️",
  ranger: "🏹",
  necromancer: "💀",
  default: "👤",
};

export const ShareableStatsCard = ({ stats }: ShareableStatsCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    try {
      toast({
        title: "📸 Generating Image...",
        description: "Please wait while we create your stats card",
      });

      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#000000",
        scale: 2,
        logging: false,
        useCORS: true,
      });

      const link = document.createElement("a");
      link.download = `${stats.name}-stats-card.png`;
      link.href = canvas.toDataURL();
      link.click();

      toast({
        title: "✅ Download Complete",
        description: "Your stats card has been saved!",
      });
    } catch (error) {
      console.error("Download error:", error);
      toast({
        title: "❌ Download Failed",
        description: "There was an error generating your stats card",
        variant: "destructive",
      });
    }
  };

  const handleShare = async () => {
    if (!cardRef.current) return;

    try {
      toast({
        title: "📸 Generating Image...",
        description: "Please wait while we create your stats card",
      });

      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#000000",
        scale: 2,
        logging: false,
        useCORS: true,
      });

      canvas.toBlob(async (blob) => {
        if (!blob) {
          toast({
            title: "❌ Share Failed",
            description: "Could not generate image",
            variant: "destructive",
          });
          return;
        }

        if (navigator.share) {
          const file = new File([blob], `${stats.name}-stats.png`, { type: "image/png" });
          await navigator.share({
            files: [file],
            title: "My Hunter Stats",
            text: `Check out my Level ${stats.level} ${stats.rank} Hunter stats!`,
          });
        } else {
          // Fallback to download if share is not supported
          const link = document.createElement("a");
          link.download = `${stats.name}-stats-card.png`;
          link.href = URL.createObjectURL(blob);
          link.click();
          
          toast({
            title: "✅ Downloaded",
            description: "Share not supported. Image downloaded instead.",
          });
        }
      });
    } catch (error) {
      console.error("Share error:", error);
      toast({
        title: "❌ Share Failed",
        description: "There was an error sharing your stats card",
        variant: "destructive",
      });
    }
  };

  const avatarEmoji = AVATAR_EMOJIS[stats.avatar || "default"];
  const totalPower = stats.strength + stats.agility + stats.intelligence + stats.vitality + stats.sense;

  return (
    <div className="space-y-4">
      <div className="flex justify-center overflow-x-auto py-4">
        <div
          ref={cardRef}
          className="w-full max-w-[420px]"
        >
          <Card className="w-full bg-gradient-to-b from-black via-primary/10 to-secondary/10 border-2 border-primary/50 shadow-[0_0_60px_hsl(var(--primary)/0.4)] relative overflow-hidden">
            {/* Mythical background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 35px, hsl(var(--primary)) 35px, hsl(var(--primary)) 36px)",
              }} />
            </div>

            {/* Top decorative border */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-secondary to-primary" />

            {/* Corner ornaments */}
            <div className="absolute top-2 left-2 w-12 h-12 border-t-2 border-l-2 border-primary animate-pulse" />
            <div className="absolute top-2 right-2 w-12 h-12 border-t-2 border-r-2 border-secondary animate-pulse" />
            <div className="absolute bottom-2 left-2 w-12 h-12 border-b-2 border-l-2 border-secondary animate-pulse" />
            <div className="absolute bottom-2 right-2 w-12 h-12 border-b-2 border-r-2 border-primary animate-pulse" />

            <div className="relative z-10 p-6">
              {/* Rank Badge - Top Right */}
              <div className="absolute top-6 right-6 text-right">
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Rank</div>
                <div className="text-3xl font-bold text-primary px-4 py-2 bg-black/50 border border-primary/50 rounded-lg" style={{ textShadow: "0 0 15px hsl(var(--primary))" }}>
                  {stats.rank}
                </div>
              </div>

              {/* Avatar Section */}
              <div className="flex flex-col items-center pt-8 pb-6">
                <div className="text-7xl relative mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-3xl opacity-60" />
                  <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/50 flex items-center justify-center">
                    <span className="text-6xl">{avatarEmoji}</span>
                  </div>
                </div>

                {/* Name and Title */}
                <h2 className="text-3xl font-bold font-cinzel text-white tracking-wider text-center mb-2" style={{ textShadow: "0 0 20px hsl(var(--primary))" }}>
                  {stats.name}
                </h2>
                {stats.title && (
                  <p className="text-lg text-secondary italic text-center" style={{ textShadow: "0 0 10px hsl(var(--secondary))" }}>
                    「 {stats.title} 」
                  </p>
                )}
              </div>

              {/* Level and Power */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-black/50 backdrop-blur-sm border border-primary/30 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-400 mb-1">Level</p>
                  <p className="text-4xl font-bold text-white" style={{ textShadow: "0 0 10px hsl(var(--primary))" }}>{stats.level}</p>
                </div>
                <div className="bg-black/50 backdrop-blur-sm border border-secondary/30 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-400 mb-1">Power</p>
                  <p className="text-4xl font-bold text-secondary" style={{ textShadow: "0 0 10px hsl(var(--secondary))" }}>{totalPower}</p>
                </div>
              </div>

              {/* Stats Radar */}
              <div className="mb-6 bg-black/30 rounded-lg p-4 border border-primary/20">
                <div className="w-full h-[240px]">
                  <StatsRadar
                    strength={stats.strength}
                    agility={stats.agility}
                    intelligence={stats.intelligence}
                    vitality={stats.vitality}
                    sense={stats.sense}
                  />
                </div>
              </div>

              {/* Individual Stats */}
              <div className="space-y-2 mb-6">
                {[
                  { label: "Strength", value: stats.strength, color: "text-red-400", border: "border-red-400/30" },
                  { label: "Agility", value: stats.agility, color: "text-green-400", border: "border-green-400/30" },
                  { label: "Intelligence", value: stats.intelligence, color: "text-blue-400", border: "border-blue-400/30" },
                  { label: "Vitality", value: stats.vitality, color: "text-yellow-400", border: "border-yellow-400/30" },
                  { label: "Sense", value: stats.sense, color: "text-purple-400", border: "border-purple-400/30" },
                ].map((stat) => (
                  <div key={stat.label} className={`flex justify-between items-center px-4 py-3 bg-black/40 border ${stat.border} rounded-lg backdrop-blur-sm`}>
                    <span className="text-sm font-medium text-gray-300">{stat.label}</span>
                    <span className={`text-2xl font-bold ${stat.color}`} style={{ textShadow: `0 0 10px currentColor` }}>{stat.value}</span>
                  </div>
                ))}
              </div>

              {/* Footer Quote */}
              <div className="pt-4 border-t border-white/10 text-center">
                <p className="text-xs text-gray-400 italic">
                  "I am a Hunter chosen by The System"
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 justify-center">
        <Button
          onClick={handleDownload}
          variant="outline"
          className="gap-2 border-primary/50 hover:bg-primary/10"
        >
          <Download className="w-4 h-4" />
          Download Card
        </Button>
        <Button
          onClick={handleShare}
          className="gap-2 bg-gradient-to-r from-primary to-secondary"
        >
          <Share2 className="w-4 h-4" />
          Share Stats
        </Button>
      </div>
    </div>
  );
};
