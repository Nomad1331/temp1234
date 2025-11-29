import { Card } from "@/components/ui/card";
import type { PlayerStats } from "@/lib/storage";
import { StatsRadar } from "./StatsRadar";
import { CARD_FRAMES } from "@/lib/cardFrames";

interface StatsCardFrameProps {
  stats: PlayerStats;
  frameId?: string;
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

export const StatsCardFrame = ({ stats, frameId }: StatsCardFrameProps) => {
  const frame = CARD_FRAMES.find((f) => f.id === (frameId || stats.selectedCardFrame)) || CARD_FRAMES[0];
  const avatarEmoji = AVATAR_EMOJIS[stats.avatar || "default"];
  const totalPower = stats.strength + stats.agility + stats.intelligence + stats.vitality + stats.sense;

  return (
    <div
      className="relative w-full max-w-[420px] aspect-[2/3]"
      style={{
        filter: `drop-shadow(0 0 30px ${frame.styles.glowColor})`,
      }}
    >
      {/* Frame Image Overlay */}
      <img
        src={frame.frameImage}
        alt={frame.name}
        className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-none"
        style={{
          filter: `drop-shadow(0 0 15px ${frame.styles.glowColor})`,
        }}
      />

      {/* Main Card Content - positioned inside the frame */}
      <Card 
        className="absolute inset-[8%] bg-gradient-to-b from-black/95 via-black/90 to-black/95 border-0 overflow-hidden z-10 rounded-sm"
        style={{
          boxShadow: `inset 0 0 30px ${frame.styles.glowColor}30`,
        }}
      >
        {/* Inner glow border */}
        <div 
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            boxShadow: `inset 0 0 20px ${frame.styles.primaryColor}40`,
          }}
        />

        <div className="relative z-10 p-4 h-full flex flex-col">
          {/* Rank Badge */}
          <div className="absolute top-3 right-3 text-right">
            <div className="text-[9px] uppercase tracking-wider mb-0.5" style={{ color: frame.styles.accentColor }}>Rank</div>
            <div
              className="text-lg font-bold px-2 py-0.5 rounded-md backdrop-blur-sm font-orbitron"
              style={{
                background: `linear-gradient(135deg, ${frame.styles.primaryColor}20, ${frame.styles.secondaryColor}40)`,
                border: `1px solid ${frame.styles.primaryColor}50`,
                color: frame.styles.primaryColor,
                textShadow: `0 0 15px ${frame.styles.glowColor}`,
              }}
            >
              {stats.rank}
            </div>
          </div>

          {/* Avatar */}
          <div className="flex flex-col items-center pt-4 pb-2">
            <div className="relative mb-1">
              <div
                className="absolute inset-[-12px] rounded-full blur-xl animate-pulse"
                style={{
                  background: `radial-gradient(circle, ${frame.styles.glowColor}, transparent)`,
                  opacity: frame.styles.glowIntensity * 0.6,
                }}
              />
              <div
                className="relative w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm"
                style={{
                  background: `linear-gradient(135deg, ${frame.styles.primaryColor}20, ${frame.styles.secondaryColor}40)`,
                  border: `2px solid ${frame.styles.primaryColor}`,
                  boxShadow: `0 0 20px ${frame.styles.glowColor}60`,
                }}
              >
                <span className="text-3xl">{avatarEmoji}</span>
              </div>
            </div>

            {/* Name */}
            <h2
              className="text-lg font-bold font-cinzel text-white tracking-wider text-center mb-0"
              style={{ textShadow: `0 0 20px ${frame.styles.glowColor}` }}
            >
              {stats.name}
            </h2>
            {stats.title && (
              <p
                className="text-[10px] italic text-center font-rajdhani"
                style={{ color: frame.styles.accentColor, textShadow: `0 0 10px ${frame.styles.glowColor}` }}
              >
                「 {stats.title} 」
              </p>
            )}
          </div>

          {/* Level and Power */}
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div 
              className="backdrop-blur-sm rounded-md p-1.5 text-center"
              style={{ 
                background: `linear-gradient(135deg, ${frame.styles.primaryColor}10, ${frame.styles.secondaryColor}20)`,
                border: `1px solid ${frame.styles.primaryColor}30`,
              }}
            >
              <p className="text-[9px] uppercase tracking-wider mb-0" style={{ color: frame.styles.accentColor }}>Level</p>
              <p className="text-xl font-bold text-white font-orbitron" style={{ textShadow: `0 0 10px ${frame.styles.glowColor}` }}>
                {stats.level}
              </p>
            </div>
            <div 
              className="backdrop-blur-sm rounded-md p-1.5 text-center"
              style={{ 
                background: `linear-gradient(135deg, ${frame.styles.primaryColor}10, ${frame.styles.secondaryColor}20)`,
                border: `1px solid ${frame.styles.primaryColor}30`,
              }}
            >
              <p className="text-[9px] uppercase tracking-wider mb-0" style={{ color: frame.styles.accentColor }}>Power</p>
              <p className="text-xl font-bold font-orbitron" style={{ color: frame.styles.primaryColor, textShadow: `0 0 10px ${frame.styles.glowColor}` }}>
                {totalPower}
              </p>
            </div>
          </div>

          {/* Stats Radar */}
          <div 
            className="mb-2 rounded-md p-1.5"
            style={{ 
              background: `linear-gradient(135deg, ${frame.styles.primaryColor}05, ${frame.styles.secondaryColor}10)`,
              border: `1px solid ${frame.styles.primaryColor}20`,
            }}
          >
            <div className="w-full h-[120px]">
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
          <div className="space-y-0.5 flex-1">
            {[
              { label: "STR", value: stats.strength, color: "hsl(0 80% 55%)" },
              { label: "AGI", value: stats.agility, color: "hsl(140 70% 45%)" },
              { label: "INT", value: stats.intelligence, color: "hsl(210 90% 55%)" },
              { label: "VIT", value: stats.vitality, color: "hsl(45 90% 50%)" },
              { label: "SEN", value: stats.sense, color: "hsl(280 70% 60%)" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex justify-between items-center px-2 py-1 rounded-sm backdrop-blur-sm"
                style={{ 
                  background: `linear-gradient(90deg, ${stat.color}10, transparent)`,
                  borderLeft: `2px solid ${stat.color}`,
                }}
              >
                <span className="text-[9px] font-medium tracking-wider font-rajdhani" style={{ color: stat.color }}>{stat.label}</span>
                <span className="text-base font-bold font-orbitron animate-stat-glow" style={{ color: stat.color, textShadow: `0 0 8px ${stat.color}` }}>
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="pt-1.5 border-t mt-1" style={{ borderColor: `${frame.styles.primaryColor}20` }}>
            <p className="text-[8px] text-center italic" style={{ color: frame.styles.accentColor, opacity: 0.7 }}>
              "I am a Hunter chosen by The System"
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
