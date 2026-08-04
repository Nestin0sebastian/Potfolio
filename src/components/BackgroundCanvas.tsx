import React, { useEffect, useRef } from 'react';

export const BackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Midnight luxury ambient moving light blobs
    const blobs = [
      { x: width * 0.2, y: height * 0.25, radius: Math.max(width, height) * 0.42, color: 'rgba(59, 130, 246, 0.14)', vx: 0.18, vy: 0.12 },
      { x: width * 0.8, y: height * 0.35, radius: Math.max(width, height) * 0.48, color: 'rgba(11, 18, 38, 0.85)', vx: -0.12, vy: 0.15 },
      { x: width * 0.5, y: height * 0.75, radius: Math.max(width, height) * 0.4, color: 'rgba(96, 165, 250, 0.08)', vx: 0.14, vy: -0.1 },
      { x: width * 0.85, y: height * 0.85, radius: Math.max(width, height) * 0.35, color: 'rgba(59, 130, 246, 0.1)', vx: -0.15, vy: -0.12 },
    ];

    // Midnight luxury star particles
    const particleCount = Math.min(Math.floor(width * 0.06), 75);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.2,
      speedY: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.5 + 0.2,
      pulse: Math.random() * 0.03 + 0.01,
      color: Math.random() > 0.3 ? '59, 130, 246' : '96, 165, 250',
    }));

    const render = () => {
      // Smooth interpolation for mouse movement
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Deep Midnight Base Background (#050816)
      ctx.fillStyle = '#050816';
      ctx.fillRect(0, 0, width, height);

      // Render Gradient Mesh Blobs
      blobs.forEach((blob, idx) => {
        blob.x += blob.vx;
        blob.y += blob.vy;

        if (blob.x - blob.radius < -200 || blob.x + blob.radius > width + 200) blob.vx *= -1;
        if (blob.y - blob.radius < -200 || blob.y + blob.radius > height + 200) blob.vy *= -1;

        const parallaxX = (mouseX - width / 2) * (0.012 * (idx + 1));
        const parallaxY = (mouseY - height / 2) * (0.012 * (idx + 1));

        const radGrad = ctx.createRadialGradient(
          blob.x + parallaxX,
          blob.y + parallaxY,
          0,
          blob.x + parallaxX,
          blob.y + parallaxY,
          blob.radius
        );
        radGrad.addColorStop(0, blob.color);
        radGrad.addColorStop(1, 'rgba(5, 8, 22, 0)');

        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(blob.x + parallaxX, blob.y + parallaxY, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Cursor Ambient Lighting Spotlight
      const cursorGrad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 380);
      cursorGrad.addColorStop(0, 'rgba(59, 130, 246, 0.12)');
      cursorGrad.addColorStop(0.5, 'rgba(59, 130, 246, 0.03)');
      cursorGrad.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = cursorGrad;
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, 380, 0, Math.PI * 2);
      ctx.fill();

      // Render Star Particles
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        p.alpha += Math.sin(Date.now() * p.pulse) * 0.005;
        const currentAlpha = Math.max(0.1, Math.min(0.7, p.alpha));

        ctx.fillStyle = `rgba(${p.color}, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute inset-0 noise-bg opacity-30 pointer-events-none" />
    </div>
  );
};
