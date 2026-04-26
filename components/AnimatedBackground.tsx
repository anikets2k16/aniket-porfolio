"use client";
import { useEffect, useRef } from 'react';
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let p: any[] = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    class Particle {
      x = Math.random() * window.innerWidth; y = Math.random() * window.innerHeight;
      vx = Math.random() - 0.5; vy = Math.random() - 0.5;
      update() { 
        this.x += this.vx; this.y += this.vy;
        if (this.x<0 || this.x>canvas!.width) this.vx*=-1;
        if (this.y<0 || this.y>canvas!.height) this.vy*=-1;
      }
    }
    const init = () => { resize(); p = Array.from({length: 70}, () => new Particle()); };
    const draw = () => {
      ctx.fillStyle = "#020617"; ctx.fillRect(0,0,canvas.width,canvas.height);
      p.forEach(i => {
        i.update(); ctx.beginPath(); ctx.arc(i.x, i.y, 1, 0, Math.PI*2);
        ctx.fillStyle = "rgba(34, 211, 238, 0.2)"; ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    init(); draw();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
}
