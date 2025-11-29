import { CardFrame } from "@/lib/cardFrames";
import { useEffect, useRef, RefObject } from "react";

interface FrameEffectsProps {
  frame: CardFrame;
  cardRef: RefObject<HTMLDivElement>;
}

export const FrameEffects = ({ frame, cardRef }: FrameEffectsProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !cardRef.current) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = cardRef.current.offsetWidth;
    canvas.height = cardRef.current.offsetHeight;

    let animationId: number;
    
    const { animation, primaryColor, accentColor, glowColor } = frame.styles;

    switch (animation) {
      case "lightning":
        animateLightning(ctx, canvas, primaryColor, accentColor);
        break;
      case "particles":
        animationId = animateParticles(ctx, canvas, glowColor);
        break;
      case "flames":
        animationId = animateFlames(ctx, canvas, primaryColor, accentColor);
        break;
      case "stars":
        animationId = animateStars(ctx, canvas, primaryColor, accentColor);
        break;
      case "leaves":
        animationId = animateLeaves(ctx, canvas, primaryColor, accentColor);
        break;
      case "shimmer":
        animationId = animateShimmer(ctx, canvas, primaryColor);
        break;
      default:
        break;
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [frame, cardRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-20"
      style={{ borderRadius: "12px" }}
    />
  );
};

// Lightning effect - electric bolts
function animateLightning(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, primary: string, accent: string) {
  const drawBolt = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Random lightning bolts on edges
    if (Math.random() > 0.85) {
      const side = Math.floor(Math.random() * 4);
      let startX, startY, endX, endY;
      
      switch (side) {
        case 0: // top
          startX = Math.random() * canvas.width;
          startY = 0;
          endX = startX + (Math.random() - 0.5) * 60;
          endY = 30 + Math.random() * 20;
          break;
        case 1: // right
          startX = canvas.width;
          startY = Math.random() * canvas.height;
          endX = canvas.width - 30 - Math.random() * 20;
          endY = startY + (Math.random() - 0.5) * 60;
          break;
        case 2: // bottom
          startX = Math.random() * canvas.width;
          startY = canvas.height;
          endX = startX + (Math.random() - 0.5) * 60;
          endY = canvas.height - 30 - Math.random() * 20;
          break;
        default: // left
          startX = 0;
          startY = Math.random() * canvas.height;
          endX = 30 + Math.random() * 20;
          endY = startY + (Math.random() - 0.5) * 60;
      }
      
      drawLightningBolt(ctx, startX, startY, endX, endY, primary, accent);
    }
    
    setTimeout(drawBolt, 100);
  };
  
  drawBolt();
}

function drawLightningBolt(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, primary: string, accent: string) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  
  const segments = 5;
  let currentX = x1;
  let currentY = y1;
  
  for (let i = 0; i < segments; i++) {
    const progress = (i + 1) / segments;
    const targetX = x1 + (x2 - x1) * progress;
    const targetY = y1 + (y2 - y1) * progress;
    const offsetX = (Math.random() - 0.5) * 15;
    const offsetY = (Math.random() - 0.5) * 15;
    
    currentX = targetX + (i < segments - 1 ? offsetX : 0);
    currentY = targetY + (i < segments - 1 ? offsetY : 0);
    
    ctx.lineTo(currentX, currentY);
  }
  
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.shadowColor = primary;
  ctx.shadowBlur = 15;
  ctx.stroke();
  
  ctx.strokeStyle = "white";
  ctx.lineWidth = 1;
  ctx.stroke();
}

// Particle effect - floating orbs
function animateParticles(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, glowColor: string): number {
  const particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number }> = [];
  
  for (let i = 0; i < 25; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8 - 0.3,
      size: Math.random() * 3 + 1,
      alpha: Math.random() * 0.6 + 0.2,
    });
  }
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = glowColor;
      ctx.globalAlpha = p.alpha;
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 10;
      ctx.fill();
      
      p.x += p.vx;
      p.y += p.vy;
      p.alpha += (Math.random() - 0.5) * 0.02;
      p.alpha = Math.max(0.1, Math.min(0.8, p.alpha));
      
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });
    
    ctx.globalAlpha = 1;
    return requestAnimationFrame(animate);
  };
  
  return animate();
}

// Flame effect - rising fire particles
function animateFlames(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, primary: string, accent: string): number {
  const flames: Array<{ x: number; y: number; vy: number; size: number; alpha: number; life: number }> = [];
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Spawn new flame particles at bottom
    if (Math.random() > 0.7) {
      flames.push({
        x: Math.random() * canvas.width,
        y: canvas.height + 5,
        vy: -1 - Math.random() * 2,
        size: 3 + Math.random() * 4,
        alpha: 0.8,
        life: 1,
      });
    }
    
    // Also spawn on sides
    if (Math.random() > 0.9) {
      const side = Math.random() > 0.5;
      flames.push({
        x: side ? 5 : canvas.width - 5,
        y: canvas.height - Math.random() * canvas.height * 0.5,
        vy: -0.5 - Math.random(),
        size: 2 + Math.random() * 3,
        alpha: 0.6,
        life: 1,
      });
    }
    
    flames.forEach((f, i) => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.size * f.life, 0, Math.PI * 2);
      
      const gradient = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * f.life);
      gradient.addColorStop(0, accent);
      gradient.addColorStop(0.5, primary);
      gradient.addColorStop(1, "transparent");
      
      ctx.fillStyle = gradient;
      ctx.globalAlpha = f.alpha * f.life;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 8;
      ctx.fill();
      
      f.y += f.vy;
      f.x += (Math.random() - 0.5) * 1.5;
      f.life -= 0.015;
      
      if (f.life <= 0) flames.splice(i, 1);
    });
    
    ctx.globalAlpha = 1;
    return requestAnimationFrame(animate);
  };
  
  return animate();
}

// Star effect - twinkling stars
function animateStars(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, primary: string, accent: string): number {
  const stars: Array<{ x: number; y: number; size: number; alpha: number; twinkleSpeed: number; phase: number }> = [];
  
  for (let i = 0; i < 40; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      alpha: Math.random(),
      twinkleSpeed: 0.02 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
    });
  }
  
  let time = 0;
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    stars.forEach((s) => {
      const twinkle = Math.sin(time * s.twinkleSpeed + s.phase) * 0.5 + 0.5;
      
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = twinkle > 0.7 ? accent : primary;
      ctx.globalAlpha = s.alpha * twinkle;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 6;
      ctx.fill();
      
      // Draw sparkle rays for bright stars
      if (twinkle > 0.8 && s.size > 1) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 0.5;
        ctx.globalAlpha = (twinkle - 0.8) * 2;
        
        for (let i = 0; i < 4; i++) {
          const angle = (i * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + Math.cos(angle) * s.size * 3, s.y + Math.sin(angle) * s.size * 3);
          ctx.stroke();
        }
      }
    });
    
    time++;
    ctx.globalAlpha = 1;
    return requestAnimationFrame(animate);
  };
  
  return animate();
}

// Leaves effect - floating leaves
function animateLeaves(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, primary: string, accent: string): number {
  const leaves: Array<{ x: number; y: number; vx: number; vy: number; rotation: number; rotationSpeed: number; size: number; alpha: number }> = [];
  
  for (let i = 0; i < 15; i++) {
    leaves.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: Math.random() * 0.5 + 0.2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.05,
      size: 4 + Math.random() * 4,
      alpha: 0.4 + Math.random() * 0.4,
    });
  }
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    leaves.forEach((leaf) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);
      ctx.globalAlpha = leaf.alpha;
      
      // Draw leaf shape
      ctx.beginPath();
      ctx.ellipse(0, 0, leaf.size, leaf.size * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = Math.random() > 0.5 ? primary : accent;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 4;
      ctx.fill();
      
      // Leaf vein
      ctx.beginPath();
      ctx.moveTo(-leaf.size * 0.8, 0);
      ctx.lineTo(leaf.size * 0.8, 0);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 0.5;
      ctx.stroke();
      
      ctx.restore();
      
      leaf.x += leaf.vx + Math.sin(leaf.rotation) * 0.2;
      leaf.y += leaf.vy;
      leaf.rotation += leaf.rotationSpeed;
      
      if (leaf.y > canvas.height + 10) {
        leaf.y = -10;
        leaf.x = Math.random() * canvas.width;
      }
      if (leaf.x < -10) leaf.x = canvas.width + 10;
      if (leaf.x > canvas.width + 10) leaf.x = -10;
    });
    
    ctx.globalAlpha = 1;
    return requestAnimationFrame(animate);
  };
  
  return animate();
}

// Shimmer effect - moving light gradient
function animateShimmer(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, primary: string): number {
  let offset = 0;
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create shimmer gradient that moves around the border
    const gradient = ctx.createLinearGradient(
      canvas.width * 0.5 + Math.cos(offset) * canvas.width * 0.5,
      0,
      canvas.width * 0.5 + Math.cos(offset + Math.PI) * canvas.width * 0.5,
      canvas.height
    );
    
    gradient.addColorStop(0, "transparent");
    gradient.addColorStop(0.4, "transparent");
    gradient.addColorStop(0.5, primary);
    gradient.addColorStop(0.6, "transparent");
    gradient.addColorStop(1, "transparent");
    
    // Draw shimmer on border area only
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = gradient;
    
    // Top border
    ctx.fillRect(0, 0, canvas.width, 12);
    // Bottom border
    ctx.fillRect(0, canvas.height - 12, canvas.width, 12);
    // Left border
    ctx.fillRect(0, 0, 12, canvas.height);
    // Right border
    ctx.fillRect(canvas.width - 12, 0, 12, canvas.height);
    
    offset += 0.02;
    ctx.globalAlpha = 1;
    return requestAnimationFrame(animate);
  };
  
  return animate();
}
