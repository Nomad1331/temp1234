import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePlayerStats } from "@/hooks/usePlayerStats";
import { toast } from "@/hooks/use-toast";
import { Sparkles, Lock, Check, Coins } from "lucide-react";
import { CARD_FRAMES, getRarityColor } from "@/lib/cardFrames";
import { storage } from "@/lib/storage";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { StatsCardFrame } from "./StatsCardFrame";

export const CardFrameShop = () => {
  const { stats, spendCredits } = usePlayerStats();
  const [unlockedFrames, setUnlockedFrames] = useState<string[]>(stats.unlockedCardFrames || ["default"]);
  const [previewFrame, setPreviewFrame] = useState<string | null>(null);

  useEffect(() => {
    // Sync with storage whenever stats change
    const currentStats = storage.getStats();
    setUnlockedFrames(currentStats.unlockedCardFrames || ["default"]);
  }, [stats]);

  const unlockFrame = (frameId: string, cost: number) => {
    if (spendCredits(cost)) {
      const updatedFrames = [...unlockedFrames, frameId];
      setUnlockedFrames(updatedFrames);
      
      // Update storage
      const currentStats = storage.getStats();
      currentStats.unlockedCardFrames = updatedFrames;
      storage.setStats(currentStats);

      const frame = CARD_FRAMES.find((f) => f.id === frameId);
      toast({
        title: "🎨 Frame Unlocked!",
        description: `${frame?.name} card frame is now yours!`,
        duration: 4000,
      });
    } else {
      toast({
        title: "⚠️ Insufficient Credits",
        description: `You need ${cost} credits. You have ${stats.credits}.`,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-primary font-cinzel" style={{ textShadow: "0 0 10px hsl(var(--neon-cyan) / 0.8)" }}>
            CARD FRAME COLLECTION
          </h2>
          <p className="text-muted-foreground mt-1">Unlock premium card designs for your stats</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Available Credits</p>
          <div className="flex items-center gap-2 justify-end">
            <Coins className="w-6 h-6 text-neon-cyan" />
            <p className="text-3xl font-bold text-neon-cyan">{stats.credits}</p>
          </div>
        </div>
      </div>

      {/* Frame Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CARD_FRAMES.map((frame) => {
          const isUnlocked = unlockedFrames.includes(frame.id);
          const isSelected = stats.selectedCardFrame === frame.id;

          return (
            <Card
              key={frame.id}
              className={`relative transition-all duration-300 ${
                isUnlocked
                  ? "bg-card border-primary/30 hover:border-primary/50"
                  : "bg-card/50 border-border"
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2 flex items-center gap-2">
                      {frame.name}
                      {isSelected && <Check className="w-5 h-5 text-primary" />}
                    </CardTitle>
                    <Badge className={`${getRarityColor(frame.rarity)} border-current`} variant="outline">
                      {frame.rarity}
                    </Badge>
                  </div>
                  {isUnlocked ? (
                    <Sparkles className="w-6 h-6 text-primary" />
                  ) : (
                    <Lock className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Preview */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full border-primary/30 hover:bg-primary/10"
                      onClick={() => setPreviewFrame(frame.id)}
                    >
                      Preview Frame
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md bg-black/95 border-primary/30">
                    <div className="flex justify-center py-4">
                      <StatsCardFrame stats={stats} frameId={frame.id} />
                    </div>
                  </DialogContent>
                </Dialog>

                {/* Cost & Unlock */}
                <div className="pt-3 border-t border-border">
                  {isUnlocked ? (
                    <div className="text-center">
                      <p className="text-sm text-primary font-medium">✓ Unlocked</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Use in Customize page
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-center gap-2 mb-3">
                        <Coins className="w-5 h-5 text-neon-cyan" />
                        <span className="text-2xl font-bold text-neon-cyan">{frame.creditCost}</span>
                        <span className="text-sm text-muted-foreground">Credits</span>
                      </div>
                      <Button
                        onClick={() => unlockFrame(frame.id, frame.creditCost)}
                        disabled={stats.credits < frame.creditCost}
                        className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80"
                      >
                        Unlock Frame
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
