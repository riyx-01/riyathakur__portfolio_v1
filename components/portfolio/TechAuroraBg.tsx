'use client';

import React, { useEffect, useRef } from 'react';

export default function TechAuroraBg() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return;

        const isMobile = window.innerWidth < 768;
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        if (isMobile || reduced) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = (canvas.width = container.clientWidth || window.innerWidth);
        let height = (canvas.height = container.clientHeight || window.innerHeight);

        const particleCount = Math.min(32, Math.floor((width * height) / 36000));
        const connectionDistance = 140;
        const distSqMax = connectionDistance * connectionDistance;

        const particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            radius: Math.random() * 1.2 + 0.5,
            baseAlpha: Math.random() * 0.45 + 0.2,
        }));

        let rafId = 0;
        let isVisible = false;

        const animate = () => {
            if (!isVisible) {
                rafId = 0;
                return;
            }
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx = -p.vx;
                if (p.y < 0 || p.y > height) p.vy = -p.vy;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(150, 200, 255, ${p.baseAlpha})`;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const d2 = dx * dx + dy * dy;

                    if (d2 < distSqMax) {
                        const opacity = (1 - Math.sqrt(d2) / connectionDistance) * 0.14;
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(100, 150, 255, ${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }
            rafId = requestAnimationFrame(animate);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                if (isVisible && !rafId) {
                    rafId = requestAnimationFrame(animate);
                } else if (!isVisible && rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = 0;
                }
            },
            { rootMargin: '150px' }
        );
        observer.observe(container);

        const handleResize = () => {
            if (!container || !canvas) return;
            width = canvas.width = container.clientWidth || window.innerWidth;
            height = canvas.height = container.clientHeight || window.innerHeight;
        };
        window.addEventListener('resize', handleResize);

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', handleResize);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 overflow-hidden pointer-events-none z-0"
            style={{ background: '#0a0510' }}
        >
            {/* Pure Radial Gradient Aurora Layers (Zero CSS Gaussian Blur Overhead) */}
            <div
                className="absolute top-[-20%] left-[-10%] w-[65%] h-[65%] rounded-full opacity-25"
                style={{ background: 'radial-gradient(circle, rgba(88,28,135,0.75) 0%, rgba(10,5,16,0) 70%)' }}
            />
            <div
                className="absolute bottom-[-20%] right-[-10%] w-[55%] h-[55%] rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.7) 0%, rgba(10,5,16,0) 70%)' }}
            />
            <div
                className="absolute top-[25%] left-[35%] w-[45%] h-[45%] rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, rgba(225,29,72,0.55) 0%, rgba(10,5,16,0) 70%)' }}
            />

            <canvas ref={canvasRef} className="hidden md:block absolute inset-0 w-full h-full opacity-80" />
        </div>
    );
}
