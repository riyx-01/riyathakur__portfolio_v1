'use client';

import React, { useEffect, useRef, useState } from 'react';
import './CyberGrid.css';

export default function CyberGrid() {
    const ref = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => setActive(entry.isIntersecting),
            { rootMargin: '150px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="cyber-grid-container">
            <div className={`cyber-grid ${active ? '' : 'is-paused'}`} />
            <div className="cyber-grid-fade" />
        </div>
    );
}
