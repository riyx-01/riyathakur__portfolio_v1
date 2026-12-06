'use client';

import React, { useState } from 'react';
import './FlipCard.css';

const EMAIL = 'riyathakur155555@gmail.com';
const GITHUB_URL = 'https://github.com/riyx-01';
const LINKEDIN_URL = 'https://www.linkedin.com/in/riyathakur01';
const RESUME_URL = 'https://drive.google.com/file/d/16WHl4tnr6Yi4Q52Bme9q7u2vIYiOxx9x/view?usp=sharing';

export default function ContactFlipCard() {
    const [isFlipped, setIsFlipped] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (navigator?.clipboard) {
            navigator.clipboard.writeText(EMAIL).catch(() => {});
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleCardClick = (e: React.MouseEvent) => {
        const target = e.target as HTMLElement;
        if (target.closest('a') || target.closest('button')) return;
        setIsFlipped(prev => !prev);
    };

    return (
        <div className="contact-card-stage">
            <div className="text-center space-y-1.5">
                <span className="font-mono text-xs tracking-[0.28em] text-[#ff2020] uppercase block">
                    &gt; CONTACT_PROTOCOL
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white">
                    Access Pass
                </h2>
            </div>

            {/* Praashoo7-inspired 3D Black Metal Flip Card */}
            <div
                className={`cyber-flip-card ${isFlipped ? 'is-flipped' : ''}`}
                onClick={handleCardClick}
                role="button"
                tabIndex={0}
                aria-label="Contact Access Card — hover or tap to flip and access resume"
                onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setIsFlipped(prev => !prev);
                    }
                }}
            >
                <div className="cyber-flip-card-inner">
                    {/* FRONT FACE */}
                    <div className="cyber-flip-card-front">
                        {/* Top Row: Chip + Network Heading & Contactless */}
                        <div className="relative z-10 flex items-start justify-between">
                            {/* Precision Vector EMV Chip */}
                            <svg
                                className="w-9 h-7 sm:w-11 sm:h-9"
                                viewBox="0 0 48 36"
                                fill="none"
                                aria-hidden="true"
                            >
                                <defs>
                                    <linearGradient id="chipGrad" x1="0" y1="0" x2="48" y2="36" gradientUnits="userSpaceOnUse">
                                        <stop offset="0%" stopColor="#fde68a" />
                                        <stop offset="50%" stopColor="#eab308" />
                                        <stop offset="100%" stopColor="#b45309" />
                                    </linearGradient>
                                </defs>
                                <rect x="1" y="1" width="46" height="34" rx="6" fill="url(#chipGrad)" stroke="#fef08a" strokeOpacity="0.6" />
                                <path d="M16 1V35M32 1V35M1 12H16M1 24H16M32 12H47M32 24H47M16 18H32" stroke="#451a03" strokeOpacity="0.55" strokeWidth="1.4" />
                                <rect x="19" y="12" width="10" height="12" rx="2" stroke="#451a03" strokeOpacity="0.55" strokeWidth="1.4" />
                            </svg>

                            <div className="flex flex-col items-end gap-1.5">
                                <span className="font-mono text-[10px] sm:text-xs font-bold tracking-[0.26em] text-white/90 uppercase">
                                    RIYX.DEV
                                </span>
                                {/* Contactless NFC Waves */}
                                <svg
                                    className="w-5 h-5 text-[#1e90ff]"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    aria-hidden="true"
                                >
                                    <path d="M6.5 15.5a5 5 0 0 0 0-7" opacity="0.5" />
                                    <path d="M10 17.5a8 8 0 0 0 0-11" opacity="0.75" />
                                    <path d="M13.5 19.5a11 11 0 0 0 0-15" />
                                </svg>
                            </div>
                        </div>

                        {/* Middle Row: Embossed Access Number & Role */}
                        <div className="relative z-10 my-auto pt-1 sm:pt-2">
                            <p className="font-mono text-[13px] sm:text-lg md:text-xl font-bold tracking-[0.12em] sm:tracking-[0.22em] text-white drop-shadow-sm whitespace-nowrap">
                                RIYX &nbsp;2025 &nbsp;2027 &nbsp;MCA1
                            </p>
                            <p className="font-mono text-[9px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] text-[#94a3b8] uppercase mt-1">
                                SOFTWARE ENGINEER &middot; UI/UX
                            </p>
                        </div>

                        {/* Bottom Row: Valid Thru + Name + Overlapping Cyber Emblem */}
                        <div className="relative z-10 flex items-end justify-between">
                            <div>
                                <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
                                    <span className="font-mono text-[7px] sm:text-[8px] leading-tight text-[#94a3b8] uppercase tracking-wider">
                                        VALID<br />THRU
                                    </span>
                                    <span className="font-mono text-[11px] sm:text-sm font-bold tracking-widest text-white">
                                        12 / 27
                                    </span>
                                </div>
                                <p className="font-mono text-[11px] sm:text-sm font-bold tracking-[0.16em] sm:tracking-[0.2em] text-white uppercase">
                                    RIYA THAKUR
                                </p>
                            </div>

                            {/* Dual Overlapping Circles (Cyber Red & Blue Theme) */}
                            <svg
                                className="w-10 h-7 sm:w-14 sm:h-9"
                                viewBox="0 0 48 32"
                                aria-hidden="true"
                            >
                                <circle cx="17" cy="16" r="12" fill="#ff2020" fillOpacity="0.9" />
                                <circle cx="31" cy="16" r="12" fill="#1e90ff" fillOpacity="0.85" />
                                <path
                                    d="M24 6.2A12 12 0 0 0 24 25.8A12 12 0 0 0 24 6.2Z"
                                    fill="#a855f7"
                                    fillOpacity="0.9"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* BACK FACE: MAGNETIC STRIP + SIGNATURE + RESUME ACCESS */}
                    <div className="cyber-flip-card-back">
                        <div className="card-mag-strip" />

                        <div className="card-sig-row">
                            <div className="card-mstrip">{EMAIL}</div>
                            <div className="card-sstrip">DEV</div>
                        </div>

                        <div className="px-4 sm:px-6 flex flex-col gap-2">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.18em] text-[#94a3b8] uppercase">
                                    CREDENTIAL VERIFIED
                                </span>
                                <span className="font-mono text-[9px] sm:text-[10px] tracking-widest text-emerald-400 uppercase">
                                    ● READY
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <a
                                    href={RESUME_URL}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 text-center py-2 sm:py-2.5 px-3 sm:px-4 rounded bg-[#ff2020] hover:bg-white text-[#0a0510] font-mono text-[11px] sm:text-sm font-bold tracking-wider sm:tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(255,32,32,0.45)] whitespace-nowrap"
                                >
                                    ACCESS RESUME ↗
                                </a>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className={`py-2 sm:py-2.5 px-3 sm:px-3.5 rounded border font-mono text-[11px] sm:text-xs font-bold tracking-wider uppercase transition-all shrink-0 ${
                                        copied
                                            ? 'border-emerald-400 bg-emerald-400/20 text-emerald-300'
                                            : 'border-[#1e90ff]/60 text-[#1e90ff] hover:bg-[#1e90ff] hover:text-[#0a0510]'
                                    }`}
                                >
                                    {copied ? 'COPIED ✓' : 'COPY'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Flip Hint & Quick Direct Links Below Card */}
            <div className="flex flex-col items-center gap-3 w-full">
                <button
                    type="button"
                    onClick={() => setIsFlipped(prev => !prev)}
                    className="font-mono text-[10px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.2em] text-[#94a3b8] hover:text-white uppercase transition-colors text-center"
                >
                    {isFlipped ? '↻ FLIP TO FRONT' : 'HOVER OR TAP CARD TO ACCESS RESUME ↻'}
                </button>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-2.5 font-mono text-xs w-full sm:w-auto">
                    <a
                        href={`mailto:${EMAIL}`}
                        className="text-center px-3.5 py-2 sm:py-1.5 rounded-sm border border-white/15 bg-white/[0.03] text-[#cbd5e1] hover:border-[#ff2020] hover:text-[#ff2020] transition-colors"
                    >
                        EMAIL
                    </a>
                    <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-center px-3.5 py-2 sm:py-1.5 rounded-sm border border-white/15 bg-white/[0.03] text-[#cbd5e1] hover:border-[#1e90ff] hover:text-[#1e90ff] transition-colors"
                    >
                        GITHUB ↗
                    </a>
                    <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-center px-3.5 py-2 sm:py-1.5 rounded-sm border border-white/15 bg-white/[0.03] text-[#cbd5e1] hover:border-[#1e90ff] hover:text-[#1e90ff] transition-colors"
                    >
                        LINKEDIN ↗
                    </a>
                    <a
                        href={RESUME_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-center px-3.5 py-2 sm:py-1.5 rounded-sm border border-[#ff2020]/50 bg-[#ff2020]/10 text-[#ff2020] hover:bg-[#ff2020] hover:text-[#0a0510] font-bold transition-colors"
                    >
                        RESUME ↗
                    </a>
                </div>
            </div>
        </div>
    );
}
