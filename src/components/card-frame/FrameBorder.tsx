import { CardFrame } from "@/lib/cardFrames";

interface FrameBorderProps {
  frame: CardFrame;
}

export const FrameBorder = ({ frame }: FrameBorderProps) => {
  const { styles, theme } = frame;

  const getCornerElements = () => {
    switch (styles.cornerStyle) {
      case "tech":
        return <TechCorners styles={styles} />;
      case "ornate":
        return <OrnateCorners styles={styles} />;
      case "organic":
        return <OrganicCorners styles={styles} />;
      case "sharp":
        return <SharpCorners styles={styles} />;
      default:
        return <TechCorners styles={styles} />;
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Outer border layer - widest, creates depth */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background: styles.outerBorder,
          padding: "3px",
        }}
      >
        {/* Middle border layer */}
        <div
          className="absolute inset-[3px] rounded-lg"
          style={{
            background: styles.middleBorder,
          }}
        />
        
        {/* Inner border layer */}
        <div
          className="absolute inset-[6px] rounded-lg"
          style={{
            background: styles.innerBorder,
            padding: "2px",
          }}
        />
        
        {/* Inner dark fill */}
        <div
          className="absolute inset-[8px] rounded-md"
          style={{
            background: "linear-gradient(135deg, hsl(220 20% 8%), hsl(220 25% 6%))",
          }}
        />
      </div>

      {/* Edge highlights for 3D effect */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background: `linear-gradient(180deg, ${styles.accentColor}30 0%, transparent 20%, transparent 80%, ${styles.primaryColor}20 100%)`,
        }}
      />
      
      {/* Side edge highlights */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background: `linear-gradient(90deg, ${styles.primaryColor}15 0%, transparent 15%, transparent 85%, ${styles.primaryColor}15 100%)`,
        }}
      />

      {/* Corner elements */}
      {getCornerElements()}

      {/* Top accent bar */}
      <div
        className="absolute top-0 left-[15%] right-[15%] h-[4px] rounded-b-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${styles.primaryColor}, ${styles.accentColor}, ${styles.primaryColor}, transparent)`,
          boxShadow: `0 0 15px ${styles.glowColor}`,
        }}
      />

      {/* Bottom accent bar */}
      <div
        className="absolute bottom-0 left-[15%] right-[15%] h-[4px] rounded-t-full"
        style={{
          background: `linear-gradient(90deg, transparent, ${styles.primaryColor}, ${styles.accentColor}, ${styles.primaryColor}, transparent)`,
          boxShadow: `0 0 15px ${styles.glowColor}`,
        }}
      />
    </div>
  );
};

// Tech-style corners (for lightning, default themes)
const TechCorners = ({ styles }: { styles: CardFrame["styles"] }) => (
  <>
    {/* Top-left corner */}
    <div className="absolute top-0 left-0 w-16 h-16">
      <div
        className="absolute top-[2px] left-[2px] w-10 h-[3px]"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute top-[2px] left-[2px] w-[3px] h-10"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute top-[8px] left-[8px] w-6 h-[2px]"
        style={{ background: styles.accentColor }}
      />
      <div
        className="absolute top-[8px] left-[8px] w-[2px] h-6"
        style={{ background: styles.accentColor }}
      />
      {/* Corner dot */}
      <div
        className="absolute top-[4px] left-[4px] w-2 h-2 rounded-full"
        style={{ background: styles.accentColor, boxShadow: `0 0 8px ${styles.glowColor}` }}
      />
    </div>

    {/* Top-right corner */}
    <div className="absolute top-0 right-0 w-16 h-16">
      <div
        className="absolute top-[2px] right-[2px] w-10 h-[3px]"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute top-[2px] right-[2px] w-[3px] h-10"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute top-[8px] right-[8px] w-6 h-[2px]"
        style={{ background: styles.accentColor }}
      />
      <div
        className="absolute top-[8px] right-[8px] w-[2px] h-6"
        style={{ background: styles.accentColor }}
      />
      <div
        className="absolute top-[4px] right-[4px] w-2 h-2 rounded-full"
        style={{ background: styles.accentColor, boxShadow: `0 0 8px ${styles.glowColor}` }}
      />
    </div>

    {/* Bottom-left corner */}
    <div className="absolute bottom-0 left-0 w-16 h-16">
      <div
        className="absolute bottom-[2px] left-[2px] w-10 h-[3px]"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute bottom-[2px] left-[2px] w-[3px] h-10"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute bottom-[8px] left-[8px] w-6 h-[2px]"
        style={{ background: styles.accentColor }}
      />
      <div
        className="absolute bottom-[8px] left-[8px] w-[2px] h-6"
        style={{ background: styles.accentColor }}
      />
      <div
        className="absolute bottom-[4px] left-[4px] w-2 h-2 rounded-full"
        style={{ background: styles.accentColor, boxShadow: `0 0 8px ${styles.glowColor}` }}
      />
    </div>

    {/* Bottom-right corner */}
    <div className="absolute bottom-0 right-0 w-16 h-16">
      <div
        className="absolute bottom-[2px] right-[2px] w-10 h-[3px]"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute bottom-[2px] right-[2px] w-[3px] h-10"
        style={{ background: styles.primaryColor, boxShadow: `0 0 10px ${styles.glowColor}` }}
      />
      <div
        className="absolute bottom-[8px] right-[8px] w-6 h-[2px]"
        style={{ background: styles.accentColor }}
      />
      <div
        className="absolute bottom-[8px] right-[8px] w-[2px] h-6"
        style={{ background: styles.accentColor }}
      />
      <div
        className="absolute bottom-[4px] right-[4px] w-2 h-2 rounded-full"
        style={{ background: styles.accentColor, boxShadow: `0 0 8px ${styles.glowColor}` }}
      />
    </div>
  </>
);

// Ornate corners (for demon, cosmic, royal themes)
const OrnateCorners = ({ styles }: { styles: CardFrame["styles"] }) => (
  <>
    {/* Top-left ornate corner */}
    <div className="absolute top-[-4px] left-[-4px] w-20 h-20">
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <path
          d="M8 8 L35 8 L40 15 L15 15 L15 40 L8 35 Z"
          fill={styles.primaryColor}
          style={{ filter: `drop-shadow(0 0 5px ${styles.glowColor})` }}
        />
        <path
          d="M12 12 L30 12 L32 16 L18 16 L18 32 L12 30 Z"
          fill={styles.accentColor}
          opacity="0.6"
        />
        <circle cx="10" cy="10" r="3" fill={styles.accentColor} style={{ filter: `drop-shadow(0 0 8px ${styles.glowColor})` }} />
      </svg>
    </div>

    {/* Top-right ornate corner */}
    <div className="absolute top-[-4px] right-[-4px] w-20 h-20">
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <path
          d="M72 8 L45 8 L40 15 L65 15 L65 40 L72 35 Z"
          fill={styles.primaryColor}
          style={{ filter: `drop-shadow(0 0 5px ${styles.glowColor})` }}
        />
        <path
          d="M68 12 L50 12 L48 16 L62 16 L62 32 L68 30 Z"
          fill={styles.accentColor}
          opacity="0.6"
        />
        <circle cx="70" cy="10" r="3" fill={styles.accentColor} style={{ filter: `drop-shadow(0 0 8px ${styles.glowColor})` }} />
      </svg>
    </div>

    {/* Bottom-left ornate corner */}
    <div className="absolute bottom-[-4px] left-[-4px] w-20 h-20">
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <path
          d="M8 72 L35 72 L40 65 L15 65 L15 40 L8 45 Z"
          fill={styles.primaryColor}
          style={{ filter: `drop-shadow(0 0 5px ${styles.glowColor})` }}
        />
        <path
          d="M12 68 L30 68 L32 64 L18 64 L18 48 L12 50 Z"
          fill={styles.accentColor}
          opacity="0.6"
        />
        <circle cx="10" cy="70" r="3" fill={styles.accentColor} style={{ filter: `drop-shadow(0 0 8px ${styles.glowColor})` }} />
      </svg>
    </div>

    {/* Bottom-right ornate corner */}
    <div className="absolute bottom-[-4px] right-[-4px] w-20 h-20">
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <path
          d="M72 72 L45 72 L40 65 L65 65 L65 40 L72 45 Z"
          fill={styles.primaryColor}
          style={{ filter: `drop-shadow(0 0 5px ${styles.glowColor})` }}
        />
        <path
          d="M68 68 L50 68 L48 64 L62 64 L62 48 L68 50 Z"
          fill={styles.accentColor}
          opacity="0.6"
        />
        <circle cx="70" cy="70" r="3" fill={styles.accentColor} style={{ filter: `drop-shadow(0 0 8px ${styles.glowColor})` }} />
      </svg>
    </div>
  </>
);

// Organic corners (for nature theme)
const OrganicCorners = ({ styles }: { styles: CardFrame["styles"] }) => (
  <>
    {/* Vine-like corner decorations */}
    {["top-0 left-0", "top-0 right-0 scale-x-[-1]", "bottom-0 left-0 scale-y-[-1]", "bottom-0 right-0 scale-[-1]"].map((position, i) => (
      <div key={i} className={`absolute ${position} w-16 h-16`}>
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <path
            d="M4 4 Q20 4 25 15 Q30 26 20 30 Q10 34 15 45 Q20 56 10 60"
            fill="none"
            stroke={styles.primaryColor}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 4px ${styles.glowColor})` }}
          />
          <circle cx="8" cy="8" r="4" fill={styles.accentColor} style={{ filter: `drop-shadow(0 0 6px ${styles.glowColor})` }} />
          <circle cx="22" cy="22" r="2" fill={styles.primaryColor} />
          <circle cx="16" cy="38" r="2" fill={styles.primaryColor} />
        </svg>
      </div>
    ))}
  </>
);

// Sharp corners (for ice, fire themes)
const SharpCorners = ({ styles }: { styles: CardFrame["styles"] }) => (
  <>
    {/* Sharp angular corners */}
    {[
      { pos: "top-0 left-0", rotate: "0" },
      { pos: "top-0 right-0", rotate: "90" },
      { pos: "bottom-0 right-0", rotate: "180" },
      { pos: "bottom-0 left-0", rotate: "270" },
    ].map(({ pos, rotate }, i) => (
      <div key={i} className={`absolute ${pos} w-14 h-14`} style={{ transform: `rotate(${rotate}deg)` }}>
        <svg viewBox="0 0 56 56" className="w-full h-full">
          <path
            d="M4 4 L28 4 L24 8 L8 8 L8 24 L4 28 Z"
            fill={styles.primaryColor}
            style={{ filter: `drop-shadow(0 0 5px ${styles.glowColor})` }}
          />
          <path
            d="M8 4 L20 4 L18 6 L10 6 L10 18 L8 20 Z"
            fill={styles.accentColor}
            opacity="0.7"
          />
          <polygon
            points="4,4 10,4 4,10"
            fill={styles.accentColor}
            style={{ filter: `drop-shadow(0 0 8px ${styles.glowColor})` }}
          />
        </svg>
      </div>
    ))}
  </>
);
