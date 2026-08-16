import React, { useEffect, useRef } from 'react';
import { BackgroundEffect } from '../../types/birthday';

interface CanvasBackgroundProps {
  effect?: BackgroundEffect;
  isNight?: boolean;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  rotation: number;
  rotSpeed: number;
  type: 'heart' | 'petal' | 'sparkle' | 'star' | 'bubble' | 'balloon';
  color: string;
  wobble: number;
  wobbleSpeed: number;
}

export const CanvasBackground: React.FC<CanvasBackgroundProps> = ({
  effect = 'hearts',
  isNight = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };
    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const isMobile = width < 768;
    const count = isMobile ? 35 : 75;

    const pinkColors = isNight
      ? ['#FF80AB', '#FF4081', '#EA80FC', '#E040FB', '#FFFFFF', '#F8BBD0']
      : ['#FF69B4', '#FFB6C1', '#FFD1DC', '#FCE4EC', '#E91E63', '#CE93D8'];

    // Heart shape drawer
    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, alpha: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.globalAlpha = alpha;
      c.fillStyle = color;
      c.beginPath();
      const topCurveHeight = size * 0.3;
      c.moveTo(0, topCurveHeight);
      // Top left curve
      c.bezierCurveTo(-size / 2, -topCurveHeight, -size, size / 3, 0, size);
      // Top right curve
      c.bezierCurveTo(size, size / 3, size / 2, -topCurveHeight, 0, topCurveHeight);
      c.closePath();
      c.fill();
      c.restore();
    };

    // Sparkle / 4-point star drawer
    const drawSparkle = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, alpha: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.globalAlpha = alpha;
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(0, -size);
      c.quadraticCurveTo(0, 0, size, 0);
      c.quadraticCurveTo(0, 0, 0, size);
      c.quadraticCurveTo(0, 0, -size, 0);
      c.quadraticCurveTo(0, 0, 0, -size);
      c.closePath();
      c.fill();
      c.restore();
    };

    // Flower petal drawer
    const drawPetal = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, alpha: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.globalAlpha = alpha;
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(0, 0, size * 0.4, size, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    };

    // Floating balloon drawer
    const drawBalloon = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, alpha: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot * 0.3);
      c.globalAlpha = alpha;
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(0, 0, size * 0.7, size, 0, 0, Math.PI * 2);
      c.fill();
      // knot
      c.beginPath();
      c.moveTo(-size * 0.15, size);
      c.lineTo(size * 0.15, size);
      c.lineTo(0, size * 1.2);
      c.closePath();
      c.fill();
      // string
      c.strokeStyle = 'rgba(255, 182, 193, 0.5)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(0, size * 1.2);
      c.quadraticCurveTo(size * 0.3, size * 1.8, 0, size * 2.5);
      c.stroke();
      c.restore();
    };

    // Generate particles
    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      let pType: Particle['type'] = 'heart';
      if (effect === 'petals') pType = Math.random() > 0.4 ? 'petal' : 'heart';
      else if (effect === 'sparkles') pType = Math.random() > 0.4 ? 'sparkle' : 'star';
      else if (effect === 'stars') pType = 'star';
      else if (effect === 'balloons') pType = Math.random() > 0.6 ? 'balloon' : 'heart';
      else {
        const rand = Math.random();
        if (rand < 0.45) pType = 'heart';
        else if (rand < 0.7) pType = 'sparkle';
        else if (rand < 0.85) pType = 'petal';
        else pType = 'bubble';
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 12 + 8,
        speedX: (Math.random() - 0.5) * 0.6,
        speedY: -(Math.random() * 0.7 + 0.4),
        opacity: Math.random() * 0.5 + 0.25,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        type: pType,
        color: pinkColors[Math.floor(Math.random() * pinkColors.length)],
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.03 + 0.01,
      });
    }

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.wobble += p.wobbleSpeed;
        p.x += p.speedX + Math.sin(p.wobble) * 0.4;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        // Subtle mouse repulsion
        if (mouseRef.current.active) {
          const dx = p.x - mouseRef.current.x;
          const dy = p.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const angle = Math.atan2(dy, dx);
            const force = (100 - dist) / 100;
            p.x += Math.cos(angle) * force * 3;
            p.y += Math.sin(angle) * force * 3;
          }
        }

        // Wrap around bounds
        if (p.y < -30) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        // Draw according to type
        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.color, p.opacity, p.rotation);
        } else if (p.type === 'sparkle' || p.type === 'star') {
          drawSparkle(ctx, p.x, p.y, p.size * 0.8, p.color, p.opacity, p.rotation);
        } else if (p.type === 'petal') {
          drawPetal(ctx, p.x, p.y, p.size * 0.9, p.color, p.opacity, p.rotation);
        } else if (p.type === 'balloon') {
          drawBalloon(ctx, p.x, p.y, p.size * 1.3, p.color, p.opacity, p.rotation);
        } else {
          ctx.save();
          ctx.globalAlpha = p.opacity * 0.5;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [effect, isNight]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
      aria-hidden="true"
    />
  );
};
