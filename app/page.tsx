'use client';

import React, { useEffect, useRef, useState } from 'react';
import AchievementsSection from '../components/portfolio/AchievementsSection';
import ProjectsDeck from '../components/portfolio/ProjectsDeck';
import SkillsSection from '../components/portfolio/SkillsSection';
import ContactFlipCard from '../components/portfolio/ContactFlipCard';
import TechAuroraBg from '../components/portfolio/TechAuroraBg';
import Preloader from '../components/portfolio/Preloader';
import dynamic from 'next/dynamic';

const SplashCursor = dynamic(() => import('../components/portfolio/SplashCursor'), { ssr: false });

function ViewportVideo({ src, className }: { src: string; className: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [shouldLoad, setShouldLoad] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoad(true);
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            },
            { rootMargin: '200px' }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={videoRef}
            className={className}
            loop
            muted
            playsInline
            preload={shouldLoad ? 'metadata' : 'none'}
        >
            {shouldLoad && <source src={src} type="video/mp4" />}
        </video>
    );
}

const projectsData = [
    {
        title: "Manthan Event Platform",
        subtitle: "LIVE ARCHITECTURE",
        stack: "Next.js, Framer Motion, Agile, Production",
        desc: "Directed end-to-end development lifecycle for my institutional flagship event, serving over 110 concurrent users.",
        features: "Led planning & Agile sprints; Real-time performance analytics framework; Risk mitigation & live deployment.",
        demo: "Leadership, Teamwork, High-pressure production deployment",
        link: "https://bvimitmanthan.vercel.app/",
        linkText: "LAUNCH DEPLOYMENT",
        theme: "red" as const
    },
    {
        title: "ARYA — Fashion E-Commerce UI",
        subtitle: "FIGMA / MOBILE UI/UX",
        stack: "Figma, Design System, Prototyping, Mobile UI",
        desc: "Minimalist, editorial-style fashion e-commerce mobile app designed around bold typography, a monochrome-and-blush palette, and image-led shopping.",
        features: "Full onboarding-to-checkout flow; Category & tag search; 2-column apparel & accessories grids; Accordion filters & dual light/dark theme pairing.",
        demo: "UI/UX Design, Design Systems, Editorial Visual Hierarchy, Mobile Prototyping",
        link: "https://www.figma.com/design/lQRMKX8Lh7G4SkKtlrp9Q7/ARYA?node-id=0-1&t=3n0seJ0EjmUPtNp7-1",
        linkText: "LAUNCH DEPLOYMENT",
        theme: "blue" as const
    },
    {
        title: "Music — Streaming App UI",
        subtitle: "FIGMA / UI STUDY",
        stack: "Figma, Mobile UI, Design Systems, Prototyping",
        desc: "Content-first mobile music streaming UI study inspired by Apple Music, pairing clean light layouts and a bold red accent with an adaptive gradient Now Playing experience.",
        features: "Listen Now, Browse, Radio, Library & Search flows; Purple gradient Now Playing screen with synced lyrics view, Playing Next queue & docked mini-player.",
        demo: "Visual Hierarchy, Content-First UI Design, Media Player Flows, Interactive Prototyping",
        link: "https://www.figma.com/design/NutA6ebajCd0YSPPvQfmVZ/Music?node-id=0-1&t=dcvlYp6gGT56ARru-1",
        linkText: "LAUNCH DEPLOYMENT",
        theme: "red" as const
    },
    {
        title: "DS Visualizer (DataStruct2.0)",
        subtitle: "CORE VIZ ENGINE",
        stack: "React, Three.js, Monaco, WASM",
        desc: "High-fidelity educational platform for visualizing complex data structures and algorithms in real-time with cinematic effects.",
        features: "Real-Time Code-to-Viz Monaco integration; 3D BookReader with TTS; WASM secure execution sandbox.",
        demo: "Advanced UI/UX, Three.js, Algorithm Engineering",
        link: "https://ds-vis.vercel.app/",
        linkText: "LAUNCH DEPLOYMENT",
        theme: "blue" as const
    },
    {
        title: "BVIMIT College Website",
        subtitle: "WEB PORTAL & ADMIN",
        stack: "Next.js, React, TypeScript, Tailwind CSS, Three.js",
        desc: "Modern, high-performance web portal and administrative platform for भारती विद्यापीठ (BVIMIT) to streamline student admissions and campus information dissemination.",
        features: "Multi-tiered admin dashboard; interactive admissions queue; high-performance rendering.",
        demo: "Next.js Server Components, Relational Database integrations, Advanced UI layouts",
        theme: "blue" as const
    },
    {
        title: "Toontastic",
        subtitle: "INTERFACE",
        stack: "JavaScript, CSS, HTML5, Figma",
        desc: "Responsive single-page application created for users to seamlessly explore and search cartoon programming metadata.",
        features: "Search cartoons by name & categories; Asynchronous data fetching & DOM logic; Clean responsive user interface.",
        demo: "Frontend development skills, User interface design, Async operations",
        link: "https://youtu.be/dC-n2tn1NYc?si=F7gB_ZNhCU_uousY",
        linkText: "LAUNCH DEMO",
        theme: "red" as const
    },
    {
        title: "Shopify & WordPress",
        subtitle: "DIGITAL CORE",
        stack: "WordPress, SEO, Responsive Design, Analytics",
        desc: "Designed responsive, conversion-focused blog and service websites with SEO content optimization and Google Analytics integrations.",
        features: "Conversion rate optimization (CRO); web analytics dashboard; responsive layout engines.",
        demo: "SEO Strategy, Web Design, Marketing Integrations",
        link: "https://nyraa360dm.wordpress.com/",
        linkText: "LAUNCH WORDPRESS",
        link2: "https://drive.google.com/file/d/19MbAi50aXKO3RRAMOhyc3VHltjBoD8gT/view?usp=sharing",
        linkText2: "LAUNCH SHOPIFY",
        theme: "blue" as const
    },
    {
        title: "LinkUp Ad-Hoc Network",
        subtitle: "DECENTRALIZED MANET",
        stack: "Python, NumPy, SciPy, Streamlit, HTML5 Canvas, Vercel",
        desc: "Decentralized mobile ad-hoc communication network enabling offline peer-to-peer messaging in crowded venues via BLE and Wi-Fi Direct.",
        features: "Novel MWS walker-first routing algorithm; +8.5% faster delivery within 2 mins; Zero-GPS 1-bit privacy; Vectorized crowd simulator engine.",
        demo: "Ad-Hoc MANET Protocols, Discrete Simulation, Algorithmic Optimization",
        link: "https://linkup2.vercel.app/",
        linkText: "LAUNCH DEMO",
        link2: "/docs/LinkUp_Project_Documentation.pdf",
        linkText2: "DOCUMENTATION",
        theme: "blue" as const
    },
    {
        title: "ChatPulse WhatsApp BI",
        subtitle: "DATA INTELLIGENCE",
        stack: "Python, Streamlit, Pandas, Plotly, TextBlob",
        desc: "Privacy-first, local BI dashboard parsing and structuring 50,000+ WhatsApp messages in less than 0.3 seconds using optimized regex.",
        features: "TextBlob sentiment analysis; interactive Plotly charts; automated PDF/PPTX report generators.",
        demo: "Regular Expressions, Data Analysis, Natural Language Processing",
        link: "https://chatpulse.streamlit.app/",
        linkText: "LAUNCH DEPLOYMENT",
        theme: "red" as const
    },
    {
        title: "Employee Management System",
        subtitle: "FULL-STACK HR PLATFORM",
        stack: "React, TypeScript, Django DRF, Docker",
        desc: "A robust, full-stack Employee Management System designed to streamline HR operations, automated payroll, and financial advance tracking.",
        features: "Automated payroll processing; Advance validation; Auth0 JWT security; Dockerized deployment.",
        demo: "Enterprise Architecture, Decoupled Systems, Database Management",
        theme: "red" as const
    },
    {
        title: "Student Management",
        subtitle: "ARCHITECTURE",
        stack: "ASP.NET MVC, C#, SQL Server, Bootstrap",
        desc: "Enterprise-grade web application facilitating student enrollment, course registration, and academic record management.",
        features: "Relational DB with stored procedures; Secure authentication & password encryption.",
        demo: "Backend development, Advanced Database logic, Enterprise Architecture",
        link: "https://youtu.be/4dxuX1xCP7E?si=EeSeAsrV-eLJu3Uk",
        linkText: "LAUNCH DEMO",
        theme: "blue" as const
    },
    {
        title: "Satyanetra (Deepfake Detection)",
        subtitle: "ML / VISION",
        stack: "Python, TensorFlow, ResNet-50, OpenCV",
        desc: "Production-ready deep learning pipeline achieving high accuracy in detecting manipulated visual media.",
        features: "Transfer learning with ResNet-50; Grad-CAM heatmaps; Tensor quantization for latency optimization.",
        demo: "Machine learning, Computer vision, Containerized web deployments",
        link: "https://youtu.be/BoMISavqd88",
        linkText: "LAUNCH DEMO",
        theme: "blue" as const
    },
    {
        title: "Breast Cancer CNN",
        subtitle: "DIAGNOSTICS",
        stack: "Python, TensorFlow, Keras, Scikit-learn",
        desc: "End-to-end deep learning solution for automated classification of breast tissue histology images with 88% accuracy.",
        features: "Medical image preprocessing & augmentation; CNN training; Hyperparameter optimization.",
        demo: "Deep learning fundamentals, Data preprocessing, Ensemble modeling",
        theme: "red" as const
    }
];

export default function Home() {
    const [enableCursor, setEnableCursor] = useState(false);

    useEffect(() => {
        // Defer WebGL cursor initialization until after initial paint
        const timer = window.setTimeout(() => setEnableCursor(true), 750);

        // 1. Gooey Nav Logic
        const navItems = document.querySelectorAll('.nav-item');
        const navBlob = document.getElementById('nav-blob');

        function updateNavBlob(activeItem: Element) {
            if (!activeItem || !navBlob || !activeItem.parentElement) return;
            const itemRect = activeItem.getBoundingClientRect();
            const containerRect = activeItem.parentElement.getBoundingClientRect();

            const leftOffset = itemRect.left - containerRect.left;
            const width = itemRect.width;

            navBlob.style.transform = `translateX(${leftOffset}px)`;
            navBlob.style.width = `${width}px`;
        }

        const initialActive = document.querySelector('.nav-item.active');
        if (initialActive) updateNavBlob(initialActive);

        const handleNavClick = (e: Event) => {
            const item = e.currentTarget as Element;
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            updateNavBlob(item);
        };
        navItems.forEach(item => item.addEventListener('click', handleNavClick));

        const sections = document.querySelectorAll('.section, #achievements');
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        const activeNav = document.querySelector(`.nav-item[href="#${id}"]`);
                        if (activeNav) {
                            navItems.forEach(nav => nav.classList.remove('active'));
                            activeNav.classList.add('active');
                            updateNavBlob(activeNav);
                        }
                    }
                });
            },
            { root: null, rootMargin: '-50% 0px -50% 0px', threshold: 0 }
        );
        sections.forEach(sec => sectionObserver.observe(sec));

        return () => {
            window.clearTimeout(timer);
            navItems.forEach(item => item.removeEventListener('click', handleNavClick));
            sectionObserver.disconnect();
        };
    }, []);

    return (
        <>
            <Preloader />
            <div className="scanline"></div>
            {enableCursor && <SplashCursor />}


            <div className="scroll-container">
                {/* 1. HERO / HEADER SECTION */}
                <section id="hero" className="section hero-section">
                    <div className="hero-bg-wrapper">
                        <ViewportVideo src="/videos/open.mp4" className="hero-bg-video" />
                        <div className="hero-overlay"></div>
                    </div>
                    <div className="container hero-content flex flex-col md:block items-center md:items-start text-center md:text-left">
                        <h1 className="display-name">RIYA THAKUR</h1>
                        <h2 className="role-title">MCA CANDIDATE & SOFTWARE ENGINEER</h2>

                        <div className="hero-meta">
                            <span className="badge">MCA.DEV</span>
                            <span className="location">MUMBAI, INDIA</span>
                        </div>

                        <p className="bio-summary">
                            Versatile Software Engineer with First-Class Honours (9.39 GPA) and a passion for crafting robust digital solutions. With expertise spanning scalable full-stack development, modern interfaces, and intelligent systems, I have a proven track record of delivering impactful applications and leading technical teams.
                        </p>

                        <div className="auth-prompt" id="auth-prompt">
                            <span className="cursor">_</span>ACCESS GRANTED
                        </div>
                    </div>
                </section>

                {/* 2. ABOUT / PERSPECTIVE SECTION */}
                <section id="about" className="section about-section">
                    <div className="about-bg-wrapper">
                        <ViewportVideo src="/videos/type.mp4" className="about-bg-video" />
                    </div>
                    <div className="container">
                        <div className="section-header">
                            <span className="subtitle">PROFESSIONAL OVERVIEW</span>
                            <h2 className="heading">ENGINEERING SCALABLE SOLUTIONS</h2>
                        </div>

                        <div className="about-grid">
                            <div className="about-text">
                                <p>I thrive at the intersection of design, data, and software engineering. With a solid foundation in computer applications and hands-on experience across the entire development stack, I build systems that solve complex problems. From intuitive frontend interfaces to highly optimized backend architectures, my goal is to drive digital innovation through clean code and strategic thinking.</p>
                            </div>

                            <div className="core-stats">
                                <div className="stat-point">
                                    <span className="stat-label">PRODUCTION PROJECTS</span>
                                    <span className="stat-value">10+</span>
                                </div>
                                <div className="stat-point">
                                    <span className="stat-label">TECHNOLOGIES & TOOLS</span>
                                    <span className="stat-value">15+</span>
                                </div>
                                <div className="stat-point">
                                    <span className="stat-label">IT GPA (FIRST-CLASS)</span>
                                    <span className="stat-value">9.39</span>
                                </div>
                                <div className="stat-point">
                                    <span className="stat-label">GRADUATION YEAR</span>
                                    <span className="stat-value">2025</span>
                                </div>
                            </div>
                        </div>

                        <div className="attributes-tags">
                            <div className="tag">FULL-STACK DEVELOPMENT</div>
                            <div className="tag">SYSTEM ARCHITECTURE</div>
                            <div className="tag">PROBLEM SOLVING</div>
                            <div className="tag">AGILE LEADERSHIP</div>
                        </div>
                    </div>
                </section>

                <SkillsSection />

                {/* 4. PROJECTS INTERFACE */}
                <section id="projects" className="section relative projects-section overflow-hidden">
                    <div
                        className="hero-bg-wrapper absolute inset-0 z-0 pointer-events-none"
                        style={{
                            background:
                                'radial-gradient(circle at 20% 20%, rgba(30, 144, 255, 0.12), transparent 45%), radial-gradient(circle at 80% 80%, rgba(255, 32, 32, 0.1), transparent 45%), #0a0510',
                        }}
                    />
                    <div className="container relative z-10">
                        <div className="section-header">
                            <span className="subtitle">By Riya Thakur</span>
                            <h2 className="heading">PROJECTS</h2>
                        </div>

                        <ProjectsDeck projects={projectsData} />
                    </div>
                </section>

                {/* 5. ACHIEVEMENTS SECTION (Replaced with the new React Component!) */}
                <AchievementsSection />

                {/* 6. CONTACT & LINKS */}
                <section id="contact" className="section relative contact-section min-h-screen flex flex-col justify-center overflow-hidden" style={{ background: '#0a0510' }}>
                    <TechAuroraBg />
                    <div className="container relative z-10 my-8 sm:my-12 px-0 sm:px-4">
                        <div className="flex justify-center items-center w-full">
                            <ContactFlipCard />
                        </div>
                    </div>
                </section>

                {/* CYBERPUNK FOOTER */}
                <footer className="w-full relative z-20 bg-[#020104] border-t border-[#ff2020]/30 py-8">
                    <div className="container mx-auto px-6">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex flex-col items-center md:items-start">
                                <span className="text-[#ff2020] font-mono text-xl font-bold tracking-widest">RIYA THAKUR</span>
                                <span className="text-[#94a3b8] font-mono text-sm tracking-widest mt-1">SYSTEM.ONLINE // {new Date().getFullYear()}</span>
                            </div>
                            
                            <div className="flex items-center gap-6">
                                <a href="https://github.com/riyx-01" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-[#ff2020] transition-colors font-mono text-sm tracking-widest">
                                    [ GITHUB ]
                                </a>
                                <a href="https://www.linkedin.com/in/riyathakur01" target="_blank" rel="noreferrer" className="text-[#94a3b8] hover:text-[#ff2020] transition-colors font-mono text-sm tracking-widest">
                                    [ LINKEDIN ]
                                </a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>

            {/* Navigation Bar */}
            <nav className="gooey-nav">
                <div className="nav-container">
                    <div className="nav-blob" id="nav-blob"></div>
                    <a href="#hero" className="nav-item active" data-index="0">
                        Home
                    </a>
                    <a href="#about" className="nav-item" data-index="1">
                        About
                    </a>
                    <a href="#skills" className="nav-item" data-index="2">
                        Skills
                    </a>
                    <a href="#projects" className="nav-item" data-index="3">
                        Projects
                    </a>
                    <a href="#achievements" className="nav-item" data-index="4">
                        Achieve
                    </a>
                    <a href="#contact" className="nav-item" data-index="5">
                            Contact
                    </a>
                </div>
            </nav>
        </>
    );
}
