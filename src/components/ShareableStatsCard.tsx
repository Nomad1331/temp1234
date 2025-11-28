import { Button } from "@/components/ui/button";
import type { PlayerStats } from "@/lib/storage";
import { Download, Share2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import html2canvas from "html2canvas";
import { useRef } from "react";
import { StatsCardFrame } from "./StatsCardFrame";

interface ShareableStatsCardProps {
  stats: PlayerStats;
  frameId?: string;
}

export const ShareableStatsCard = ({ stats, frameId }: ShareableStatsCardProps) => {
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

  return (
    <div className="space-y-4">
      <div className="flex justify-center overflow-x-auto py-4">
        <div ref={cardRef}>
          <StatsCardFrame stats={stats} frameId={frameId} />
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
