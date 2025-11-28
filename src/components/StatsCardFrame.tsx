import { Card } from "@/components/ui/card";
import type { PlayerStats } from "@/lib/storage";
import { StatsRadar } from "./StatsRadar";
import { CARD_FRAMES } from "@/lib/cardFrames";
import { useRef, useEffect } from "react";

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
  const cardRef = useRef<HTMLDivElement>(null);
  const frame = CARD_FRAMES.find((f) => f.id === (frameId || stats.selectedCardFrame)) || CARD_FRAMES[0];
  const avatarEmoji = AVATAR_EMOJIS[stats.avatar || "default"];
  const totalPower = stats.strength + stats.agility + stats.intelligence + stats.vitality + stats.sense;

  // Particle animation effect
  useEffect(() => {
    if (frame.styles.animation === "particles" && cardRef.current) {
      const canvas = document.createElement("canvas");
      canvas.style.position = "absolute";
      canvas.style.top = "0";
      canvas.style.left = "0";
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.pointerEvents = "none";
      canvas.style.zIndex = "5";
      cardRef.current.prepend(canvas);

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = cardRef.current.offsetWidth;
      canvas.height = cardRef.current.offsetHeight;

      const particles: Array<{ x: number; y: number; vx: number; vy: number; alpha: number }> = [];
      for (let i = 0; i < 30; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          alpha: Math.random() * 0.5 + 0.3,
        });
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = frame.styles.glowColor;

        particles.forEach((p) => {
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fill();

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        });

        requestAnimationFrame(animate);
      };

      animate();

      return () => {
        canvas.remove();
      };
    }
  }, [frame]);

  const getCornerDecoration = () => {
    const baseClasses = "absolute w-12 h-12";
    const borderClasses = "border-2";
    
    switch (frame.styles.cornerStyle) {
      case "sharp":
        return borderClasses;
      case "rounded":
        return `${borderClasses} rounded-lg`;
      case "ornate":
        return `${borderClasses} rounded-full`;
      case "geometric":
        return borderClasses;
    }
  };

  const getAnimationClass = () => {
    switch (frame.styles.animation) {
      case "pulse":
        return "animate-pulse";
      case "shimmer":
        return "animate-shimmer";
      case "glow":
        return "animate-glow";
      case "holographic":
        return "animate-holographic";
      default:
        return "";
    }
  };

  return (
    <div
      ref={cardRef}
      className="relative w-full max-w-[420px] aspect-[2/3]"
      style={{
        boxShadow: `0 0 60px ${frame.styles.glowColor}`,
      }}
    >
      <Card className={`w-full h-full bg-gradient-to-b from-black via-black/95 to-black border-4 relative overflow-hidden ${getAnimationClass()}`}
        style={{
          borderImage: `linear-gradient(135deg, ${frame.styles.borderGradient.replace(/from-|via-|to-/g, '').split(' ').join(', ')}) 1`,
        }}
      >
        {/* Background overlay */}
        {frame.styles.backgroundOverlay && (
          <div
            className="absolute inset-0 z-0"
            style={{
              background: frame.styles.backgroundOverlay,
              opacity: 0.6,
            }}
          />
        )}

        {/* Mythical pattern */}
        <div className="absolute inset-0 z-0" style={{ opacity: frame.styles.patternOpacity }}>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 35px, currentColor 35px, currentColor 36px)",
              color: frame.styles.glowColor,
            }}
          />
        </div>

        {/* Top/Bottom decorative borders */}
        <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${frame.styles.borderGradient}`} />
        <div className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${frame.styles.borderGradient}`} />

        {/* Corner ornaments */}
        <div className={`${getCornerDecoration()} top-2 left-2 border-t-2 border-l-2`} style={{ borderColor: frame.styles.glowColor }} />
        <div className={`${getCornerDecoration()} top-2 right-2 border-t-2 border-r-2`} style={{ borderColor: frame.styles.glowColor }} />
        <div className={`${getCornerDecoration()} bottom-2 left-2 border-b-2 border-l-2`} style={{ borderColor: frame.styles.glowColor }} />
        <div className={`${getCornerDecoration()} bottom-2 right-2 border-b-2 border-r-2`} style={{ borderColor: frame.styles.glowColor }} />

        <div className="relative z-10 p-6 h-full flex flex-col">
          {/* Rank Badge */}
          <div className="absolute top-6 right-6 text-right">
            <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">Rank</div>
            <div
              className="text-2xl font-bold px-3 py-1 bg-black/70 border rounded-lg backdrop-blur-sm"
              style={{
                borderColor: frame.styles.glowColor,
                color: frame.styles.glowColor,
                textShadow: `0 0 15px ${frame.styles.glowColor}`,
              }}
            >
              {stats.rank}
            </div>
          </div>

          {/* Avatar */}
          <div className="flex flex-col items-center pt-8 pb-4">
            <div className="relative mb-3">
              <div
                className="absolute inset-0 rounded-full blur-2xl"
                style={{
                  background: `radial-gradient(circle, ${frame.styles.glowColor}, transparent)`,
                  opacity: frame.styles.glowIntensity,
                }}
              />
              <div
                className="relative w-24 h-24 rounded-full border-2 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                style={{
                  borderColor: frame.styles.glowColor,
                  boxShadow: `0 0 20px ${frame.styles.glowColor}`,
                }}
              >
                <span className="text-5xl">{avatarEmoji}</span>
              </div>
            </div>

            {/* Name */}
            <h2
              className="text-2xl font-bold font-cinzel text-white tracking-wider text-center mb-1"
              style={{ textShadow: `0 0 20px ${frame.styles.glowColor}` }}
            >
              {stats.name}
            </h2>
            {stats.title && (
              <p
                className="text-sm italic text-center"
                style={{ color: frame.styles.glowColor, textShadow: `0 0 10px ${frame.styles.glowColor}` }}
              >
                「 {stats.title} 」
              </p>
            )}
          </div>

          {/* Level and Power */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-black/50 backdrop-blur-sm border rounded-lg p-3 text-center" style={{ borderColor: `${frame.styles.glowColor}30` }}>
              <p className="text-xs text-gray-400 mb-1">Level</p>
              <p className="text-3xl font-bold text-white" style={{ textShadow: `0 0 10px ${frame.styles.glowColor}` }}>
                {stats.level}
              </p>
            </div>
            <div className="bg-black/50 backdrop-blur-sm border rounded-lg p-3 text-center" style={{ borderColor: `${frame.styles.glowColor}30` }}>
              <p className="text-xs text-gray-400 mb-1">Power</p>
              <p className="text-3xl font-bold" style={{ color: frame.styles.glowColor, textShadow: `0 0 10px ${frame.styles.glowColor}` }}>
                {totalPower}
              </p>
            </div>
          </div>

          {/* Stats Radar */}
          <div className="mb-4 bg-black/30 rounded-lg p-3 border" style={{ borderColor: `${frame.styles.glowColor}20` }}>
            <div className="w-full h-[160px]">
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
          <div className="space-y-1.5 flex-1">
            {[
              { label: "STR", value: stats.strength, color: "#ef4444" },
              { label: "AGI", value: stats.agility, color: "#22c55e" },
              { label: "INT", value: stats.intelligence, color: "#3b82f6" },
              { label: "VIT", value: stats.vitality, color: "#eab308" },
              { label: "SEN", value: stats.sense, color: "#a855f7" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex justify-between items-center px-3 py-2 bg-black/40 border rounded backdrop-blur-sm"
                style={{ borderColor: `${stat.color}30` }}
              >
                <span className="text-xs font-medium text-gray-300 tracking-wider">{stat.label}</span>
                <span className="text-xl font-bold animate-stat-number" style={{ color: stat.color, textShadow: `0 0 10px ${stat.color}` }}>
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="pt-3 border-t mt-2" style={{ borderColor: `${frame.styles.glowColor}20` }}>
            <p className="text-[10px] text-gray-500 text-center italic">
              "I am a Hunter chosen by The System"
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
