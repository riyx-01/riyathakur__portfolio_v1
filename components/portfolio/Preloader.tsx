'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setIsLoading(false);
            return;
        }

        const duration = 550;
        const start = performance.now();
        let rafId = 0;

        const step = (now: number) => {
            const elapsed = now - start;
            const pct = Math.min(100, Math.round((elapsed / duration) * 100));
            setProgress(pct);
            if (elapsed < duration) {
                rafId = requestAnimationFrame(step);
            } else {
                setIsLoading(false);
            }
        };

        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="fixed inset-0 z-[99999] bg-[#020104] flex flex-col items-center justify-center overflow-hidden pointer-events-none"
                >
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                                className="absolute inset-0 rounded-full border border-t-[#ff2020] border-r-transparent border-b-[#1e90ff] border-l-transparent"
                            />
                            <span className="font-mono text-2xl font-bold text-white tracking-tighter">
                                R<span className="text-[#ff2020]">T</span>
                            </span>
                        </div>

                        <div className="flex flex-col items-center gap-2.5 w-56">
                            <div className="w-full flex justify-between font-mono text-[10px] text-[#94a3b8] tracking-widest uppercase">
                                <span>SYSTEM.BOOT</span>
                                <span>{progress}%</span>
                            </div>

                            <div className="w-full h-[2px] bg-[#1a0830] relative overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-[#1e90ff] to-[#ff2020]"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
