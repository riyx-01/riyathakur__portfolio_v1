'use client';

import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useAnimation, PanInfo } from 'framer-motion';

const EMAIL = 'riyathakur155555@gmail.com';
const GITHUB_URL = 'https://github.com/riyx-01';
const LINKEDIN_URL = 'https://www.linkedin.com/in/riyathakur01';
const RESUME_URL = 'https://drive.google.com/file/d/1x9zK4yhTtD9LZJ_vbkFlNRk6nsxOzfzP/view?usp=sharing';

export default function ContactFlipCard() {
    const [isFlipped, setIsFlipped] = useState(false);
    const [copied, setCopied] = useState(false);
    const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
    const controls = useAnimation();
    const rotateY = useMotionValue(0);

    useEffect(() => {
        controls.set({ rotateY: 0 });
    }, [controls]);

    const handleCopyEmail = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (navigator?.clipboard) {
            navigator.clipboard.writeText(EMAIL).catch(() => {});
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
    };

    const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const threshold = 90;
        if (info.offset.x < -threshold && !isFlipped) {
            setIsFlipped(true);
            controls.start({ rotateY: -180, transition: { type: 'spring', stiffness: 200, damping: 22 } });
        } else if (info.offset.x > threshold && isFlipped) {
            setIsFlipped(false);
            controls.start({ rotateY: 0, transition: { type: 'spring', stiffness: 200, damping: 22 } });
        } else {
            controls.start({ rotateY: isFlipped ? -180 : 0, transition: { type: 'spring', stiffness: 300, damping: 22 } });
        }
    };

    const handleFlipToBack = () => {
        setIsFlipped(true);
        controls.start({ rotateY: -180, transition: { type: 'spring', stiffness: 200, damping: 22 } });
    };

    const handleFlipToFront = () => {
        setIsFlipped(false);
        controls.start({ rotateY: 0, transition: { type: 'spring', stiffness: 200, damping: 22 } });
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setSpotlight({ x, y, active: true });
    };

    return (
        <div
            className="w-full max-w-4xl mx-auto px-2 sm:px-4 py-6"
            style={{ perspective: 2000 }}
        >
            <motion.div
                className="w-full relative cursor-grab active:cursor-grabbing min-h-[600px] sm:min-h-[500px]"
                style={{ transformStyle: 'preserve-3d', rotateY, willChange: 'transform' }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDrag={(_e, info) => {
                    const currentBase = isFlipped ? -180 : 0;
                    rotateY.set(currentBase + info.offset.x / 3);
                }}
                onDragEnd={handleDragEnd}
                animate={controls}
            >
                {/* FRONT FACE: EXECUTIVE DEVELOPER PASS */}
                <div
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setSpotlight(prev => ({ ...prev, active: false }))}
                    className="absolute inset-0 rounded-2xl overflow-hidden border border-white/15 bg-[#0c0716]/95 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_-10px_rgba(255,32,32,0.2)] flex flex-col justify-between p-6 sm:p-8 md:p-10"
                    style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        pointerEvents: isFlipped ? 'none' : 'auto',
                    }}
                >
                    {/* Subtle Interactive Spotlight + Architectural Grid */}
                    <div
                        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                        style={{
                            opacity: spotlight.active ? 1 : 0,
                            background: `radial-gradient(500px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 32, 32, 0.14), rgba(30, 144, 255, 0.06) 45%, transparent 75%)`,
                        }}
                    />
                    <div
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
                            backgroundSize: '28px 28px',
                        }}
                    />
                    {/* Top Gradient Accent Hairline */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff2020] via-[#1e90ff] to-[#ff2020]" />

                    {/* Top Status Bar */}
                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                        <div className="flex items-center gap-2.5">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                            </span>
                            <span className="font-mono text-[11px] sm:text-xs tracking-[0.18em] text-emerald-300 uppercase font-semibold">
                                Open to Opportunities
                            </span>
                        </div>
                        <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-[#94a3b8] uppercase">
                            MUMBAI, IN // RT-01
                        </span>
                    </div>

                    {/* Hero Prompt */}
                    <div className="relative z-10 my-6">
                        <span className="font-mono text-xs text-[#ff2020] tracking-[0.25em] uppercase block mb-2">
                            &gt; INITIATE_CONNECTION
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase leading-[1.05] text-white">
                            Let&apos;s Build Something{' '}
                            <span className="bg-gradient-to-r from-[#ff2020] via-[#ff6b6b] to-[#1e90ff] bg-clip-text text-transparent">
                                Remarkable
                            </span>
                        </h2>
                        <p className="text-sm sm:text-base text-[#94a3b8] mt-2.5 font-sans">
                            MCA Candidate &amp; Software Engineer &middot; Full-Stack Systems &middot; UI/UX Engineering
                        </p>
                    </div>

                    {/* 2x2 Interactive Channel Tiles */}
                    <div
                        className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                        onPointerDown={e => e.stopPropagation()}
                    >
                        {/* Email Tile */}
                        <div className="group flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#ff2020]/60 hover:bg-[#ff2020]/[0.06] transition-all duration-200">
                            <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 min-w-0 flex-1">
                                <div className="w-10 h-10 rounded-lg bg-[#ff2020]/15 border border-[#ff2020]/30 flex items-center justify-center text-[#ff2020] shrink-0">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <span className="block font-mono text-[10px] tracking-widest text-[#64748b] uppercase">Email</span>
                                    <span className="block text-xs sm:text-sm font-semibold text-white truncate group-hover:text-[#ff2020] transition-colors">
                                        {EMAIL}
                                    </span>
                                </div>
                            </a>
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className={`font-mono text-[10px] tracking-wider uppercase px-2.5 py-1.5 rounded border transition-all shrink-0 ${
                                    copied
                                        ? 'border-emerald-400/70 bg-emerald-400/15 text-emerald-300'
                                        : 'border-white/15 text-[#94a3b8] hover:border-[#ff2020] hover:text-white'
                                }`}
                            >
                                {copied ? 'COPIED ✓' : 'COPY'}
                            </button>
                        </div>

                        {/* GitHub Tile */}
                        <a
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#1e90ff]/60 hover:bg-[#1e90ff]/[0.06] transition-all duration-200"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-lg bg-[#1e90ff]/15 border border-[#1e90ff]/30 flex items-center justify-center text-[#1e90ff] shrink-0">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <span className="block font-mono text-[10px] tracking-widest text-[#64748b] uppercase">GitHub</span>
                                    <span className="block text-xs sm:text-sm font-semibold text-white truncate group-hover:text-[#1e90ff] transition-colors">
                                        github.com/riyx-01
                                    </span>
                                </div>
                            </div>
                            <span className="font-mono text-sm text-[#64748b] group-hover:text-[#1e90ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                                ↗
                            </span>
                        </a>

                        {/* LinkedIn Tile */}
                        <a
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#1e90ff]/60 hover:bg-[#1e90ff]/[0.06] transition-all duration-200"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-lg bg-[#1e90ff]/15 border border-[#1e90ff]/30 flex items-center justify-center text-[#1e90ff] shrink-0">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <span className="block font-mono text-[10px] tracking-widest text-[#64748b] uppercase">LinkedIn</span>
                                    <span className="block text-xs sm:text-sm font-semibold text-white truncate group-hover:text-[#1e90ff] transition-colors">
                                        in/riyathakur01
                                    </span>
                                </div>
                            </div>
                            <span className="font-mono text-sm text-[#64748b] group-hover:text-[#1e90ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                                ↗
                            </span>
                        </a>

                        {/* Resume Highlight Tile */}
                        <a
                            href={RESUME_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-[#ff2020]/15 to-[#1e90ff]/10 border border-[#ff2020]/40 hover:border-[#ff2020] hover:shadow-[0_0_25px_rgba(255,32,32,0.25)] transition-all duration-200"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-lg bg-[#ff2020] flex items-center justify-center text-[#0a0510] shrink-0">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div className="min-w-0">
                                    <span className="block font-mono text-[10px] tracking-widest text-[#ff8a8a] uppercase">Curriculum Vitae</span>
                                    <span className="block text-xs sm:text-sm font-bold text-white truncate">
                                        View Full Resume
                                    </span>
                                </div>
                            </div>
                            <span className="font-mono text-xs font-bold text-[#ff2020] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                                OPEN ↗
                            </span>
                        </a>
                    </div>

                    {/* Footer Interaction Bar */}
                    <div className="relative z-10 flex items-center justify-between gap-4 pt-5 mt-5 border-t border-white/10">
                        <span className="hidden sm:inline font-mono text-[11px] tracking-[0.2em] text-[#64748b] uppercase">
                            &larr; Drag card to flip &rarr;
                        </span>
                        <button
                            type="button"
                            onClick={handleFlipToBack}
                            onPointerDown={e => e.stopPropagation()}
                            className="ml-auto px-4 py-2 border border-[#ff2020]/60 bg-[#ff2020]/10 text-[#ff2020] hover:bg-[#ff2020] hover:text-black font-mono text-xs tracking-widest uppercase transition-all duration-200 rounded-sm cursor-pointer"
                        >
                            REVEAL TERMINAL &gt;
                        </button>
                    </div>
                </div>

                {/* BACK FACE: INTERACTIVE TERMINAL DOSSIER */}
                <div
                    className="absolute inset-0 rounded-2xl overflow-hidden border border-[#ff2020]/40 bg-[#07040d]/95 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_-10px_rgba(30,144,255,0.2)] flex flex-col justify-between p-6 sm:p-8 md:p-10"
                    style={{
                        transform: 'rotateY(-180deg)',
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        pointerEvents: isFlipped ? 'auto' : 'none',
                    }}
                >
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1e90ff] via-[#ff2020] to-[#1e90ff]" />

                    {/* Terminal Window Chrome */}
                    <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-[#ff2020]" />
                            <span className="w-3 h-3 rounded-full bg-[#1e90ff]" />
                            <span className="w-3 h-3 rounded-full bg-white/20" />
                            <span className="ml-2 font-mono text-xs text-[#94a3b8]">
                                riya@portfolio:~/contact-protocol
                            </span>
                        </div>
                        <span className="font-mono text-[11px] text-emerald-400 tracking-widest uppercase">
                            ONLINE
                        </span>
                    </div>

                    {/* Terminal Dossier Body */}
                    <div className="relative z-10 my-auto py-4 font-mono text-xs sm:text-sm space-y-3.5 text-left">
                        <div>
                            <span className="text-[#ff2020]">$ whoami</span>
                            <p className="text-white mt-0.5 pl-4">
                                Riya Thakur &mdash; MCA Candidate &amp; Software Engineer
                            </p>
                        </div>
                        <div>
                            <span className="text-[#1e90ff]">$ credentials --verified</span>
                            <p className="text-[#cbd5e1] mt-0.5 pl-4">
                                BSc IT (Honours, 9.39 CGPA) &middot; Google UX &amp; Python &middot; IIT Kanpur Cloud
                            </p>
                        </div>
                        <div>
                            <span className="text-[#1e90ff]">$ stack --core</span>
                            <p className="text-[#cbd5e1] mt-0.5 pl-4">
                                Next.js, React, TypeScript, Python, Three.js, Tailwind CSS, MANET Protocols
                            </p>
                        </div>
                        <div>
                            <span className="text-emerald-400">$ status --availability</span>
                            <p className="text-emerald-300 mt-0.5 pl-4">
                                ACCESS GRANTED &mdash; Ready for Internships, Full-Stack &amp; UI/UX Roles
                            </p>
                        </div>
                    </div>

                    {/* Terminal Actions */}
                    <div
                        className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10"
                        onPointerDown={e => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={handleFlipToFront}
                            className="px-4 py-2 border border-white/20 bg-white/5 text-[#cbd5e1] hover:border-[#1e90ff] hover:text-[#1e90ff] font-mono text-xs tracking-widest uppercase transition-colors rounded-sm cursor-pointer"
                        >
                            &lt; FLIP TO PASS
                        </button>

                        <div className="flex flex-wrap items-center gap-3 ml-auto">
                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                className={`px-4 py-2 border font-mono text-xs tracking-widest uppercase transition-colors rounded-sm cursor-pointer ${
                                    copied
                                        ? 'border-emerald-400 bg-emerald-400/15 text-emerald-300'
                                        : 'border-[#1e90ff]/60 text-[#1e90ff] hover:bg-[#1e90ff] hover:text-black'
                                }`}
                            >
                                {copied ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}
                            </button>
                            <a
                                href={RESUME_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="px-5 py-2 border border-[#ff2020] bg-[#ff2020] text-[#0a0510] hover:bg-transparent hover:text-[#ff2020] font-mono text-xs font-bold tracking-widest uppercase transition-all rounded-sm shadow-[0_0_20px_rgba(255,32,32,0.35)] cursor-pointer"
                            >
                                [ VIEW RESUME ↗ ]
                            </a>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
