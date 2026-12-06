'use client';

import React, { useState, useMemo, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  generateCertificateCardArt,
  getStrapTextureUrl,
  type CertificateArtInput,
} from './certificateCardArt';

const Lanyard = dynamic(() => import('./Lanyard'), { ssr: false });

type CredentialGroup =
  | 'DESIGN & UX'
  | 'TECH & AI'
  | 'HACKATHONS'
  | 'DATA & BI'
  | 'SEMINARS & LEADERSHIP';

interface CertificateItem extends CertificateArtInput {
  id: string;
  group: CredentialGroup;
  featured?: boolean;
}

const CERTIFICATES: CertificateItem[] = [
  // DESIGN & UX
  {
    id: 'google-ux',
    group: 'DESIGN & UX',
    tag: 'UX DESIGN',
    name: 'Foundations of User Experience (UX) Design',
    issuer: 'Google',
    date: 'Dec 2023',
    credentialId: 'U28UUECWE6JN',
    skills: 'UX Research, UI Design',
    link: 'https://www.coursera.org/account/accomplishments/records/U28UUECWE6JN',
    featured: true,
    accent: 'blue',
  },
  {
    id: 'figma-intro',
    group: 'DESIGN & UX',
    tag: 'UI / PROTOTYPING',
    name: 'Introduction To Figma',
    issuer: 'LearnTube.ai',
    date: 'Jul 2024',
    credentialId: 'INT-M-2-3059-975035',
    skills: 'Figma, Wireframing',
    featured: true,
    accent: 'blue',
  },

  // TECH & AI
  {
    id: 'iitk-cloud',
    group: 'TECH & AI',
    tag: 'CLOUD',
    name: 'Cloud Computing',
    issuer: 'SWAYAM–NPTEL | IIT Kanpur',
    date: 'Apr 2026',
    skills: 'Cloud Architecture',
    link: 'https://drive.google.com/drive/u/1/folders/1CJPIVb02JXLGTqDJscZfEatueatYEUBA',
    featured: true,
    accent: 'blue',
  },
  {
    id: 'nptel-cn',
    group: 'TECH & AI',
    tag: 'NETWORKING',
    name: 'Computer Networks and Internet Protocol',
    issuer: 'NPTEL',
    date: 'Apr 2026',
    skills: 'TCP/IP, Network Protocols',
    link: 'https://drive.google.com/drive/u/1/folders/1CJPIVb02JXLGTqDJscZfEatueatYEUBA',
    accent: 'blue',
  },
  {
    id: 'google-python',
    group: 'TECH & AI',
    tag: 'PYTHON',
    name: 'Crash Course on Python',
    issuer: 'Google',
    date: 'Dec 2023',
    credentialId: 'D8VFMHVJW5DC',
    skills: 'Python Scripting',
    link: 'https://www.coursera.org/account/accomplishments/records/D8VFMHVJW5DC',
    featured: true,
    accent: 'blue',
  },
  {
    id: 'coursera-genai',
    group: 'TECH & AI',
    tag: 'GEN AI',
    name: 'Introduction to Generative AI',
    issuer: 'Coursera',
    date: 'Sep 2023',
    credentialId: '6PWAKABR546Q',
    skills: 'Generative AI, LLMs',
    accent: 'blue',
  },
  {
    id: 'python-ai',
    group: 'TECH & AI',
    tag: 'AI / PYTHON',
    name: 'Python using AI',
    issuer: 'AI for Techies',
    date: 'Jun 2025',
    credentialId: '30',
    skills: 'Python, AI Workflows',
    link: 'https://certx.in/certificate/24529ebe-94a8-4d06-9c76-2b3957e1c588447819',
    accent: 'blue',
  },
  {
    id: 'coursera-linux',
    group: 'TECH & AI',
    tag: 'LINUX',
    name: 'Command Line in Linux',
    issuer: 'Coursera',
    date: 'Dec 2023',
    credentialId: '257YVB8AVJ6T',
    skills: 'Linux CLI, Shell',
    accent: 'blue',
  },

  // HACKATHONS
  {
    id: 'hawk-athon',
    group: 'HACKATHONS',
    tag: 'HACKATHON',
    name: 'International UAi HAWK-ATHON Certificate',
    issuer: 'HackwithIndia',
    date: 'Mar 2026',
    skills: 'Rapid Prototyping, Team Build',
    status: 'COMPETITIVE',
    featured: true,
    accent: 'red',
  },
  {
    id: 'ratefluencer-ai',
    group: 'HACKATHONS',
    tag: 'HACKATHON',
    name: 'National Level AI Hackathon 2026 Certificate',
    issuer: 'RateFluencer',
    date: 'Jun 2026',
    skills: 'AI Engineering, Sprint',
    status: 'COMPETITIVE',
    featured: true,
    accent: 'red',
  },
  {
    id: 'codorra-2026',
    group: 'HACKATHONS',
    tag: 'HACKATHON',
    name: 'Codorra Hackathon 2026 Certificate',
    issuer: 'Codorra Hackathon',
    date: 'Jun 2026',
    skills: 'Full-Stack Solution',
    status: 'COMPETITIVE',
    accent: 'red',
  },

  // DATA & BI
  {
    id: 'nasba-dataviz',
    group: 'DATA & BI',
    tag: 'DATA VIZ',
    name: 'Data Visualization: Storytelling',
    issuer: 'NASBA',
    date: 'Jul 2026',
    skills: 'Data Storytelling',
    accent: 'blue',
  },
  {
    id: 'nasba-bigdata',
    group: 'DATA & BI',
    tag: 'BIG DATA',
    name: 'Big Data Analytics with Hadoop & Spark',
    issuer: 'NASBA',
    date: 'Jun 2026',
    skills: 'Hadoop, Apache Spark',
    accent: 'blue',
  },
  {
    id: 'pmi-excel',
    group: 'DATA & BI',
    tag: 'ANALYTICS',
    name: 'Excel: Data Storytelling',
    issuer: 'Project Management Institute',
    date: 'Jun 2026',
    skills: 'Excel, Reporting',
    accent: 'blue',
  },
  {
    id: 'coursera-decisions',
    group: 'DATA & BI',
    tag: 'DATA',
    name: 'Ask Questions to Make Data-Driven Decisions',
    issuer: 'Coursera',
    date: 'Dec 2023',
    credentialId: 'LU22CTSQ65T6',
    skills: 'Databases, Analytics',
    accent: 'blue',
  },
  {
    id: 'coursera-data',
    group: 'DATA & BI',
    tag: 'DATA',
    name: 'Foundations: Data, Data, Everywhere',
    issuer: 'Coursera',
    date: 'Sep 2023',
    credentialId: '8JRULGUNWHZT',
    skills: 'Data Fundamentals',
    accent: 'blue',
  },

  // SEMINARS & LEADERSHIP
  {
    id: 'pmi-leadership',
    group: 'SEMINARS & LEADERSHIP',
    tag: 'LEADERSHIP',
    name: 'Leadership Styles, Behaviors, and Approaches',
    issuer: 'Project Management Institute',
    date: 'Jun 2026',
    skills: 'Team Leadership',
    accent: 'red',
  },
  {
    id: 'pmi-events',
    group: 'SEMINARS & LEADERSHIP',
    tag: 'MANAGEMENT',
    name: 'Event Planning Foundations',
    issuer: 'PMI / NASBA',
    date: 'Jun 2026',
    skills: 'Event Management',
    accent: 'red',
  },
  {
    id: 'google-ads',
    group: 'SEMINARS & LEADERSHIP',
    tag: 'MARKETING',
    name: 'Google Ads Display Certification',
    issuer: 'Google',
    date: 'Feb 2024',
    expires: 'Feb 2025',
    skills: 'Digital Marketing',
    accent: 'blue',
  },
  {
    id: 'spring-boot-workshop',
    group: 'SEMINARS & LEADERSHIP',
    tag: 'WORKSHOP',
    name: 'Spring Boot Application Design Workshop',
    issuer: 'BVIMIT | RBI IT Pvt. Ltd.',
    date: 'Dec 2025',
    status: 'COMPLETED',
    skills: 'Spring Boot, Java Architecture',
    accent: 'blue',
  },
  {
    id: 'ai-seminar',
    group: 'SEMINARS & LEADERSHIP',
    tag: 'SEMINAR',
    name: 'AI Models in Real-World Applications',
    issuer: 'BVIMIT',
    date: 'Mar 2026',
    status: 'COMPLETED',
    skills: 'Applied AI Models',
    accent: 'blue',
  },
  {
    id: 'cursa-french',
    group: 'SEMINARS & LEADERSHIP',
    tag: 'LANGUAGE',
    name: 'Basic French Course For Beginners',
    issuer: 'Cursa',
    date: 'Jul 2024',
    skills: 'French',
    link: 'https://cursacertificates.s3.amazonaws.com/cert_01b73d04860730c31932f124c62dfbbe.png?time=1722162166',
    accent: 'blue',
  },
  {
    id: 'ratatype-typing',
    group: 'SEMINARS & LEADERSHIP',
    tag: 'SKILL',
    name: 'Typing Certificate',
    issuer: 'Ratatype',
    date: 'Jul 2024',
    credentialId: '7340244',
    accent: 'blue',
  },
];

type FilterTab = 'FEATURED' | CredentialGroup | 'ALL';

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'FEATURED', label: 'FEATURED' },
  { id: 'DESIGN & UX', label: 'DESIGN & UX' },
  { id: 'TECH & AI', label: 'TECH & AI' },
  { id: 'HACKATHONS', label: 'HACKATHONS' },
  { id: 'DATA & BI', label: 'DATA & BI' },
  { id: 'SEMINARS & LEADERSHIP', label: 'SEMINARS & LEADERSHIP' },
  { id: 'ALL', label: 'ALL' },
];

export default function AchievementsSection() {
  const [filter, setFilter] = useState<FilterTab>('FEATURED');
  const [selectedId, setSelectedId] = useState<string>(CERTIFICATES[0].id);
  const [isClient, setIsClient] = useState(false);
  const [shouldLoadLanyard, setShouldLoadLanyard] = useState(false);
  const lanyardStageRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const el = lanyardStageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadLanyard(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const counts = useMemo(() => {
    const map: Record<FilterTab, number> = {
      FEATURED: CERTIFICATES.filter(c => c.featured).length,
      'DESIGN & UX': CERTIFICATES.filter(c => c.group === 'DESIGN & UX').length,
      'TECH & AI': CERTIFICATES.filter(c => c.group === 'TECH & AI').length,
      HACKATHONS: CERTIFICATES.filter(c => c.group === 'HACKATHONS').length,
      'DATA & BI': CERTIFICATES.filter(c => c.group === 'DATA & BI').length,
      'SEMINARS & LEADERSHIP': CERTIFICATES.filter(c => c.group === 'SEMINARS & LEADERSHIP').length,
      ALL: CERTIFICATES.length,
    };
    return map;
  }, []);

  const visibleCerts = useMemo(() => {
    if (filter === 'FEATURED') return CERTIFICATES.filter(c => c.featured);
    if (filter === 'ALL') return CERTIFICATES;
    return CERTIFICATES.filter(c => c.group === filter);
  }, [filter]);

  useEffect(() => {
    if (visibleCerts.length > 0 && !visibleCerts.some(c => c.id === selectedId)) {
      setSelectedId(visibleCerts[0].id);
    }
  }, [visibleCerts, selectedId]);

  const activeIndex = Math.max(
    0,
    visibleCerts.findIndex(c => c.id === selectedId)
  );
  const activeCert = visibleCerts[activeIndex] || CERTIFICATES[0];

  const cardArt = useMemo(() => {
    if (!isClient) return { frontImage: '', backImage: '' };
    return generateCertificateCardArt(activeCert);
  }, [isClient, activeCert]);

  const strapUrl = useMemo(() => {
    if (!isClient) return '';
    return getStrapTextureUrl();
  }, [isClient]);

  const handleStep = (dir: -1 | 1) => {
    if (visibleCerts.length === 0) return;
    const nextIdx = (activeIndex + dir + visibleCerts.length) % visibleCerts.length;
    setSelectedId(visibleCerts[nextIdx].id);
  };

  return (
    <section
      id="achievements"
      className="relative w-full text-white overflow-hidden py-32 px-6 md:px-12 font-sans selection:bg-[#ff2020] selection:text-[#0a0510] min-h-screen"
      style={{ background: 'linear-gradient(to bottom, #0a0510 0%, #0d1b2a 50%, #0a0510 100%)' }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1e90ff]/10 via-transparent to-transparent z-0" />
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col gap-24">

        {/* 1. MILESTONES LEDGER */}
        <div className="flex flex-col gap-12">
          <header className="flex flex-col gap-2">
            <span className="font-mono text-[#888899] text-sm tracking-[0.2em] uppercase">ACHIEVEMENTS</span>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">TIMELINE LEDGER</h2>
          </header>

          <div className="relative pl-8 before:content-[''] before:absolute before:top-0 before:left-[3px] before:w-[1px] before:h-full before:bg-[#1a0830]">

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative mb-16 group">
              <div className="absolute top-1 -left-[2.1rem] w-3 h-3 bg-[#0a0510] border-2 border-[#1e90ff] rounded-full group-hover:bg-[#1e90ff] group-hover:shadow-[0_0_15px_rgba(30,144,255,0.5)] transition-all duration-300" />
              <h3 className="text-2xl font-bold mb-2 text-white">Technical Lead — Manthan Event</h3>
              <p className="text-[#888899] text-lg leading-relaxed">Directed end-to-end development lifecycle for Bharati Vidyapeeth flagship event&apos;s digital infrastructure, successfully serving 110+ concurrent users via Agile sprints and delivering production deployment securely.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="relative mb-16 group">
              <div className="absolute top-1 -left-[2.1rem] w-3 h-3 bg-[#0a0510] border-2 border-[#ff2020] rounded-full group-hover:bg-[#ff2020] group-hover:shadow-[0_0_15px_rgba(255,32,32,0.5)] transition-all duration-300" />
              <h3 className="text-2xl font-bold mb-2 text-white">MCA Candidate — BVIMIT Mumbai</h3>
              <p className="text-[#888899] text-lg leading-relaxed">Pursuing Master of Computer Applications (2025 – 2027) with deep specialization in advanced software architecture, systems engineering, and full-stack web applications.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="relative mb-16 group">
              <div className="absolute top-1 -left-[2.1rem] w-3 h-3 bg-[#0a0510] border-2 border-[#1e90ff] rounded-full group-hover:bg-[#1e90ff] group-hover:shadow-[0_0_15px_rgba(30,144,255,0.5)] transition-all duration-300" />
              <h3 className="text-2xl font-bold mb-2 text-white">The Hindu Change Maker Awards</h3>
              <p className="text-[#888899] text-lg leading-relaxed">Provided critical real-time video editing and post-production support during this nationally televised award ceremony in a high-pressure, time-constrained environment.</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="relative mb-16 group">
              <div className="absolute top-1 -left-[2.1rem] w-3 h-3 bg-[#0a0510] border-2 border-[#ff2020] rounded-full group-hover:bg-[#ff2020] group-hover:shadow-[0_0_15px_rgba(255,32,32,0.5)] transition-all duration-300" />
              <h3 className="text-2xl font-bold mb-2 text-white">BSc IT (Honours) — S. K. Somaiya Degree College</h3>
              <p className="text-[#888899] text-lg leading-relaxed">Completed First-Class Honours degree in Information Technology with an outstanding 9.39/10 GPA, gaining comprehensive fundamentals in algorithm design and database systems.</p>
            </motion.div>

          </div>
        </div>

        {/* 2. INTERACTIVE 3D LANYARD CERTIFICATES VAULT */}
        <div className="flex flex-col gap-10 mt-8 border-t border-[#ffffff10] pt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <header className="flex flex-col gap-2">
              <span className="font-mono text-[#1e90ff] text-sm font-bold tracking-wider">
                &gt; CERTIFICATES.VAULT
              </span>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">
                Verified Certificates
              </h2>
            </header>
            <p className="font-mono text-xs md:text-sm text-[#888899] tracking-wider uppercase">
              {filter === 'FEATURED'
                ? `Curated Highlights (${visibleCerts.length} of ${CERTIFICATES.length})`
                : `Showing ${visibleCerts.length} ${visibleCerts.length === 1 ? 'certificate' : 'certificates'}`}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 font-mono text-xs md:text-sm" role="group" aria-label="Certificate filters">
            {FILTER_TABS.map(tab => {
              const isActive = filter === tab.id;
              const isHackathonTab = tab.id === 'HACKATHONS';
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`transition-all duration-200 px-3.5 py-2 rounded-sm uppercase font-semibold border flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e90ff] ${
                    isActive
                      ? isHackathonTab
                        ? 'bg-[#ff2020] text-[#0a0510] border-[#ff2020] shadow-[0_0_12px_rgba(255,32,32,0.4)]'
                        : 'bg-[#1e90ff] text-[#0a0510] border-[#1e90ff] shadow-[0_0_12px_rgba(30,144,255,0.4)]'
                      : 'text-[#94a3b8] hover:text-white hover:border-white/30 bg-[#0a0510]/60 border-white/10'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-sm ${
                      isActive ? 'bg-[#0a0510]/20 text-[#0a0510]' : 'bg-white/5 text-[#64748b]'
                    }`}
                  >
                    {counts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Unified Interactive Lanyard Stage + Curated Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Left: 3D Physics Lanyard Certificate Stage */}
            <div ref={lanyardStageRef} className="lg:col-span-7 relative rounded-2xl border border-white/15 bg-[#080713]/95 overflow-hidden flex flex-col min-h-[500px] sm:min-h-[580px] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)]">
              {/* Subtle Ambient Spotlight Behind Lanyard */}
              <div
                className="pointer-events-none absolute inset-0 transition-all duration-500"
                style={{
                  background:
                    activeCert.accent === 'red'
                      ? 'radial-gradient(circle at 50% 48%, rgba(255, 32, 32, 0.16), transparent 65%)'
                      : 'radial-gradient(circle at 50% 48%, rgba(30, 144, 255, 0.16), transparent 65%)',
                }}
              />

              {/* Top Stage Header */}
              <div className="relative z-10 flex items-center justify-between px-5 pt-4 pb-1 pointer-events-none">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase">
                  3D CERTIFICATE PASS // {String(activeIndex + 1).padStart(2, '0')} OF {String(visibleCerts.length).padStart(2, '0')}
                </span>
                <span
                  className={`font-mono text-[11px] tracking-widest uppercase px-2.5 py-0.5 rounded-sm border ${
                    activeCert.accent === 'red'
                      ? 'text-[#ff2020] border-[#ff2020]/40 bg-[#ff2020]/10'
                      : 'text-[#1e90ff] border-[#1e90ff]/40 bg-[#1e90ff]/10'
                  }`}
                >
                  {activeCert.tag}
                </span>
              </div>

              {/* React Bits 3D Lanyard Component (Lazy-mounted near viewport) */}
              <div className="relative flex-1 w-full" style={{ height: '520px' }}>
                {isClient && shouldLoadLanyard && cardArt.frontImage ? (
                  <Lanyard
                    frontImage={cardArt.frontImage}
                    backImage={cardArt.backImage}
                    strapImage={strapUrl}
                    cardColor="#e8eef7"
                    strapColor="#090712"
                    orientation="landscape"
                    finish="matte"
                    cornerRadius={0.18}
                    size={0.86}
                    strapLength={0.18}
                    strapWidth={0.55}
                    metal={activeCert.accent === 'red' ? 'graphite' : 'silver'}
                    gravity={1}
                    damping={0.5}
                    elasticity={0.5}
                    breeze={0.25}
                    interactive={true}
                    intro={true}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6">
                    <div className="w-full max-w-md rounded-xl border border-white/10 bg-[#0d1020] p-6 text-center space-y-2">
                      <span className="font-mono text-[11px] text-[#1e90ff] tracking-widest uppercase">
                        {activeCert.tag}
                      </span>
                      <p className="text-lg font-bold text-white">{activeCert.name}</p>
                      <p className="font-mono text-xs text-[#94a3b8]">{activeCert.issuer} &middot; {activeCert.date}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Controls HUD */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-white/10 bg-[#070510]/95">
                <div className="flex flex-col min-w-0">
                  <span className="text-xs sm:text-sm font-bold text-white truncate">
                    {activeCert.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#94a3b8] truncate">
                    {activeCert.issuer} &middot; {activeCert.date}
                    {activeCert.credentialId ? ` · ID: ${activeCert.credentialId}` : ''}
                  </span>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  {activeCert.link && (
                    <a
                      href={activeCert.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-mono text-xs font-bold tracking-wider px-3 py-1.5 rounded-sm border transition-colors ${
                        activeCert.accent === 'red'
                          ? 'border-[#ff2020]/60 text-[#ff2020] hover:bg-[#ff2020] hover:text-black'
                          : 'border-[#1e90ff]/60 text-[#1e90ff] hover:bg-[#1e90ff] hover:text-black'
                      }`}
                    >
                      VERIFY ↗
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous certificate"
                    className="font-mono text-xs px-3 py-1.5 rounded-sm border border-white/15 text-[#cbd5e1] hover:border-white/40 hover:text-white transition-colors"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next certificate"
                    className="font-mono text-xs px-3 py-1.5 rounded-sm border border-white/15 text-[#cbd5e1] hover:border-white/40 hover:text-white transition-colors"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Unified Curated Certificate Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3 max-h-[540px] overflow-y-auto pr-1 custom-scrollbar">
                {visibleCerts.map((cert, idx) => {
                  const isSelected = cert.id === activeCert.id;
                  const isRed = cert.accent === 'red';
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSelectedId(cert.id)}
                      className={`text-left w-full rounded-xl p-4 border transition-all duration-200 flex flex-col gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e90ff] ${
                        isSelected
                          ? isRed
                            ? 'bg-[#ff2020]/10 border-[#ff2020] shadow-[0_0_20px_rgba(255,32,32,0.18)]'
                            : 'bg-[#1e90ff]/10 border-[#1e90ff] shadow-[0_0_20px_rgba(30,144,255,0.18)]'
                          : 'bg-[#0b0818]/70 border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[#64748b]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`font-mono text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm border ${
                              isRed
                                ? 'text-[#ff2020] border-[#ff2020]/40 bg-[#ff2020]/10'
                                : 'text-[#1e90ff] border-[#1e90ff]/40 bg-[#1e90ff]/10'
                            }`}
                          >
                            {cert.tag}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#64748b]">{cert.date}</span>
                      </div>

                      <h3 className="text-base font-bold text-white leading-snug">
                        {cert.name}
                      </h3>

                      <div className="flex items-center justify-between gap-2 w-full text-xs font-mono text-[#94a3b8]">
                        <span className="truncate">{cert.issuer}</span>
                        {isSelected && (
                          <span className={isRed ? 'text-[#ff2020]' : 'text-[#1e90ff]'}>
                            ACTIVE ●
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Footer Curation Prompt */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                {filter === 'FEATURED' ? (
                  <>
                    <span className="font-mono text-xs text-[#64748b]">
                      Curated highlights selected for clarity
                    </span>
                    <button
                      type="button"
                      onClick={() => setFilter('ALL')}
                      className="font-mono text-xs tracking-wider uppercase px-3.5 py-2 border border-white/15 text-[#cbd5e1] hover:border-[#1e90ff] hover:text-[#1e90ff] transition-colors rounded-sm shrink-0"
                    >
                      VIEW ALL ({CERTIFICATES.length}) &rarr;
                    </button>
                  </>
                ) : (
                  <>
                    <span className="font-mono text-xs text-[#64748b]">
                      Select any certificate to inspect in 3D
                    </span>
                    <button
                      type="button"
                      onClick={() => setFilter('FEATURED')}
                      className="font-mono text-xs tracking-wider uppercase px-3.5 py-2 border border-white/15 text-[#cbd5e1] hover:border-[#1e90ff] hover:text-[#1e90ff] transition-colors rounded-sm shrink-0"
                    >
                      BACK TO FEATURED
                    </button>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
