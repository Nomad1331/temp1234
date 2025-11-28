import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { usePlayerStats } from "@/hooks/usePlayerStats";
import { storage } from "@/lib/storage";
import { toast } from "@/hooks/use-toast";
import { Home, Save, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CARD_FRAMES, getRarityColor } from "@/lib/cardFrames";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { StatsCardFrame } from "@/components/StatsCardFrame";

const AVATAR_OPTIONS = [
  { id: "warrior", emoji: "⚔️", name: "Warrior", description: "Master of combat" },
  { id: "mage", emoji: "🔮", name: "Mage", description: "Wielder of magic" },
  { id: "assassin", emoji: "🗡️", name: "Assassin", description: "Silent hunter" },
  { id: "tank", emoji: "🛡️", name: "Tank", description: "Unbreakable defender" },
  { id: "ranger", emoji: "🏹", name: "Ranger", description: "Precise marksman" },
  { id: "necromancer", emoji: "💀", name: "Necromancer", description: "Commander of death" },
];

const TITLE_OPTIONS = [
  "Awakened Hunter",
  "Rising Shadow",
  "System's Chosen",
  "Monster Slayer",
  "Gate Conqueror",
  "Legendary Hunter",
  "S-Rank Hunter",
  "The Monarch",
  "Solo Leveler",
  "Dungeon Master",
];

const Customize = () => {
  const { stats } = usePlayerStats();
  const navigate = useNavigate();
  const [selectedAvatar, setSelectedAvatar] = useState(stats.avatar || "default");
  const [selectedTitle, setSelectedTitle] = useState(stats.title || "Awakened Hunter");
  const [customName, setCustomName] = useState(stats.name);
  const [selectedCardFrame, setSelectedCardFrame] = useState(stats.selectedCardFrame || "default");
  const unlockedFrames = stats.unlockedCardFrames || ["default"];

  const saveCustomization = () => {
    const updatedStats = {
      ...stats,
      name: customName,
      avatar: selectedAvatar,
      title: selectedTitle,
      selectedCardFrame: selectedCardFrame,
    };
    storage.setStats(updatedStats);
    
    toast({
      title: "✨ Customization Saved",
      description: "Your profile has been updated!",
      duration: 3000,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 pt-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-primary mb-2 font-cinzel" style={{ textShadow: "0 0 10px hsl(var(--neon-cyan) / 0.8)" }}>
            CUSTOMIZE PROFILE
          </h1>
          <p className="text-muted-foreground">Personalize your hunter identity</p>
        </div>
        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="gap-2 border-primary/50 hover:bg-primary/10"
        >
          <Home className="w-4 h-4" />
          Back to Awakening
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Name Section */}
        <Card className="p-6 bg-card border-primary/30">
          <h2 className="text-2xl font-bold text-primary mb-4 font-cinzel">Hunter Name</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-muted-foreground">Your Name</Label>
              <Input
                id="name"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="mt-2 bg-background border-primary/20"
                placeholder="Enter your hunter name"
              />
            </div>
          </div>
        </Card>

        {/* Avatar Selection */}
        <Card className="p-6 bg-card border-primary/30">
          <h2 className="text-2xl font-bold text-primary mb-4 font-cinzel">Avatar</h2>
          <div className="grid grid-cols-3 gap-3">
            {AVATAR_OPTIONS.map((avatar) => (
              <button
                key={avatar.id}
                onClick={() => setSelectedAvatar(avatar.id)}
                className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                  selectedAvatar === avatar.id
                    ? "border-primary bg-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.4)]"
                    : "border-border bg-background hover:border-primary/50"
                }`}
              >
                <div className="text-4xl mb-2">{avatar.emoji}</div>
                <p className="text-xs font-semibold text-foreground">{avatar.name}</p>
                <p className="text-xs text-muted-foreground">{avatar.description}</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Title Selection */}
        <Card className="p-6 bg-card border-primary/30 lg:col-span-2">
          <h2 className="text-2xl font-bold text-primary mb-4 font-cinzel">Title</h2>
          <div className="grid md:grid-cols-5 gap-3">
            {TITLE_OPTIONS.map((title) => (
              <button
                key={title}
                onClick={() => setSelectedTitle(title)}
                className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                  selectedTitle === title
                    ? "border-secondary bg-secondary/20 shadow-[0_0_15px_hsl(var(--secondary)/0.4)]"
                    : "border-border bg-background hover:border-secondary/50"
                }`}
              >
                <p className="text-sm font-semibold text-foreground text-center">「 {title} 」</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Card Frame Selection */}
        <Card className="p-6 bg-card border-primary/30 lg:col-span-2">
          <h2 className="text-2xl font-bold text-primary mb-4 font-cinzel">Card Frame</h2>
          <div className="grid md:grid-cols-4 gap-3">
            {CARD_FRAMES.map((frame) => {
              const isUnlocked = unlockedFrames.includes(frame.id);
              const isSelected = selectedCardFrame === frame.id;

              return (
                <div key={frame.id} className="relative">
                  <button
                    onClick={() => isUnlocked && setSelectedCardFrame(frame.id)}
                    disabled={!isUnlocked}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-primary bg-primary/20 shadow-[0_0_20px_hsl(var(--primary)/0.4)]"
                        : isUnlocked
                        ? "border-border bg-background hover:border-primary/50 hover:scale-105"
                        : "border-border/30 bg-background/30 cursor-not-allowed opacity-50"
                    }`}
                  >
                    {!isUnlocked && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Lock className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}
                    <div className={isUnlocked ? "" : "blur-sm"}>
                      <p className="text-sm font-semibold text-foreground mb-1">{frame.name}</p>
                      <Badge className={`${getRarityColor(frame.rarity)} text-xs`} variant="outline">
                        {frame.rarity}
                      </Badge>
                    </div>
                  </button>
                  {isUnlocked && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="mt-1 w-full text-xs hover:bg-primary/10 text-muted-foreground hover:text-primary"
                        >
                          Preview
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md bg-black/95 border-primary/30">
                        <div className="flex justify-center py-4">
                          <StatsCardFrame 
                            stats={{
                              ...stats,
                              name: customName,
                              avatar: selectedAvatar,
                              title: selectedTitle,
                            }} 
                            frameId={frame.id} 
                          />
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Unlock more frames in the Reward Centre
          </p>
        </Card>

        {/* Preview */}
        <Card className="p-6 bg-gradient-to-br from-background via-background to-primary/5 border-primary/30 lg:col-span-2">
          <h2 className="text-2xl font-bold text-primary mb-4 font-cinzel">Preview</h2>
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-full blur-xl opacity-30 animate-pulse" />
              <div className="relative w-24 h-24 rounded-full border-4 border-primary/50 flex items-center justify-center bg-gradient-to-br from-background to-primary/20 text-5xl">
                {AVATAR_OPTIONS.find(a => a.id === selectedAvatar)?.emoji || "👤"}
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-foreground font-cinzel">{customName}</h3>
              <p className="text-sm text-secondary italic mt-1">「 {selectedTitle} 」</p>
              <p className="text-sm text-muted-foreground mt-2">Level {stats.level} • {stats.rank}</p>
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="lg:col-span-2 flex justify-center">
          <Button
            onClick={saveCustomization}
            className="gap-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 px-8 py-6 text-lg"
          >
            <Save className="w-5 h-5" />
            Save Customization
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Customize;
