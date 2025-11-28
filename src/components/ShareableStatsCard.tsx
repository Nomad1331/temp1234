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
      <div
        ref={cardRef}
        className="w-full max-w-2xl mx-auto overflow-x-auto"
      >
        <Card className="min-w-[640px] aspect-video bg-gradient-to-br from-black via-primary/10 to-secondary/10 border-2 border-primary/50 shadow-[0_0_60px_hsl(var(--primary)/0.4)] relative overflow-hidden p-4 sm:p-8">
          {/* Mythical background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 35px, hsl(var(--primary)) 35px, hsl(var(--primary)) 36px)",
            }} />
          </div>

          {/* Glowing corner ornaments */}
          <div className="absolute top-0 left-0 w-32 h-32">
            <div className="absolute top-4 left-4 w-16 h-16 border-t-4 border-l-4 border-primary animate-pulse" />
          </div>
          <div className="absolute top-0 right-0 w-32 h-32">
            <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-secondary animate-pulse" />
          </div>
          <div className="absolute bottom-0 left-0 w-32 h-32">
            <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-secondary animate-pulse" />
          </div>
          <div className="absolute bottom-0 right-0 w-32 h-32">
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-4 border-r-4 border-primary animate-pulse" />
          </div>

          <div className="relative z-10 h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="text-4xl sm:text-6xl relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-2xl opacity-50" />
                  <span className="relative">{avatarEmoji}</span>
                </div>
                <div>
                  <h2 className="text-2xl sm:text-4xl font-bold font-cinzel text-white tracking-wider" style={{ textShadow: "0 0 20px hsl(var(--primary))" }}>
                    {stats.name}
                  </h2>
                  {stats.title && (
                    <p className="text-sm sm:text-lg text-secondary italic" style={{ textShadow: "0 0 10px hsl(var(--secondary))" }}>
                      「 {stats.title} 」
                    </p>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs sm:text-sm text-gray-400 uppercase tracking-wider">Rank</div>
                <div className="text-xl sm:text-3xl font-bold text-primary" style={{ textShadow: "0 0 15px hsl(var(--primary))" }}>
                  {stats.rank}
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
              {/* Stats Radar */}
              <div className="flex items-center justify-center">
                <div className="w-full max-w-[200px] sm:max-w-sm">
                  <StatsRadar
                    strength={stats.strength}
                    agility={stats.agility}
                    intelligence={stats.intelligence}
                    vitality={stats.vitality}
                    sense={stats.sense}
                  />
                </div>
              </div>

              {/* Stats details */}
              <div className="space-y-2 sm:space-y-4 flex flex-col justify-center">
                <div className="bg-white/5 backdrop-blur-sm border border-primary/30 rounded-lg p-3 sm:p-4">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <p className="text-xs sm:text-sm text-gray-400">Level</p>
                      <p className="text-2xl sm:text-4xl font-bold text-white">{stats.level}</p>
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-400">Power</p>
                      <p className="text-2xl sm:text-4xl font-bold text-secondary">{totalPower}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  {[
                    { label: "Strength", value: stats.strength, color: "text-red-400" },
                    { label: "Agility", value: stats.agility, color: "text-green-400" },
                    { label: "Intelligence", value: stats.intelligence, color: "text-blue-400" },
                    { label: "Vitality", value: stats.vitality, color: "text-yellow-400" },
                    { label: "Sense", value: stats.sense, color: "text-purple-400" },
                  ].map((stat) => (
                    <div key={stat.label} className="flex justify-between items-center px-2 sm:px-3 py-1 bg-white/5 rounded">
                      <span className="text-xs sm:text-sm text-gray-300">{stat.label}</span>
                      <span className={`text-sm sm:text-lg font-bold ${stat.color}`}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/10 text-center">
              <p className="text-xs sm:text-sm text-gray-400 italic">
                "I am a Hunter chosen by The System"
              </p>
            </div>
          </div>
        </Card>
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
