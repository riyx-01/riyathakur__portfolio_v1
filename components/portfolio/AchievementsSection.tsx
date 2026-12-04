'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type CredentialGroup =
  | 'TECH & AI'
  | 'DESIGN & UX'
  | 'DATA & BI'
  | 'HACKATHONS'
  | 'EDUCATION'
  | 'LEADERSHIP & MORE';

interface CredentialItem {
  group: CredentialGroup;
  tag: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills?: string;
  status?: string;
  expires?: string;
  link?: string;
  featured?: boolean;
  accent: 'blue' | 'red';
}

const CREDENTIALS: CredentialItem[] = [
  // DESIGN & UX
  {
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
    group: 'TECH & AI',
    tag: 'LINUX',
    name: 'Command Line in Linux',
    issuer: 'Coursera',
    date: 'Dec 2023',
    credentialId: '257YVB8AVJ6T',
    skills: 'Linux CLI, Shell',
    accent: 'blue',
  },

  // HACKATHONS (Unified in the exact same grid)
  {
    group: 'HACKATHONS',
    tag: 'HACKATHON',
    name: 'International UAi HAWK-ATHON',
    issuer: 'HackwithIndia',
    date: 'Mar 2026',
    skills: 'Rapid Prototyping, Team Build',
    status: 'COMPETITIVE',
    featured: true,
    accent: 'red',
  },
  {
    group: 'HACKATHONS',
    tag: 'HACKATHON',
    name: 'National Level AI Hackathon 2026',
    issuer: 'RateFluencer',
    date: 'Jun 2026',
    skills: 'AI Engineering, Sprint',
    status: 'COMPETITIVE',
    featured: true,
    accent: 'red',
  },
  {
    group: 'HACKATHONS',
    tag: 'HACKATHON',
    name: 'Codorra Hackathon 2026',
    issuer: 'Codorra Hackathon',
    date: 'Jun 2026',
    skills: 'Full-Stack Solution',
    status: 'COMPETITIVE',
    accent: 'red',
  },

  // DATA & BI
  {
    group: 'DATA & BI',
    tag: 'DATA VIZ',
    name: 'Data Visualization: Storytelling',
    issuer: 'NASBA',
    date: 'Jul 2026',
    skills: 'Data Storytelling',
    accent: 'blue',
  },
  {
    group: 'DATA & BI',
    tag: 'BIG DATA',
    name: 'Big Data Analytics with Hadoop & Spark',
    issuer: 'NASBA',
    date: 'Jun 2026',
    skills: 'Hadoop, Apache Spark',
    accent: 'blue',
  },
  {
    group: 'DATA & BI',
    tag: 'ANALYTICS',
    name: 'Excel: Data Storytelling',
    issuer: 'Project Management Institute',
    date: 'Jun 2026',
    skills: 'Excel, Reporting',
    accent: 'blue',
  },
  {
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
    group: 'DATA & BI',
    tag: 'DATA',
    name: 'Foundations: Data, Data, Everywhere',
    issuer: 'Coursera',
    date: 'Sep 2023',
    credentialId: '8JRULGUNWHZT',
    skills: 'Data Fundamentals',
    accent: 'blue',
  },

  // EDUCATION
  {
    group: 'EDUCATION',
    tag: 'POSTGRAD',
    name: 'MCA (Master of Computer Applications)',
    issuer: 'BVIMIT, Mumbai',
    date: '2025 – 2027',
    status: 'PURSUING',
    skills: 'Software Engineering & IT',
    accent: 'red',
  },
  {
    group: 'EDUCATION',
    tag: 'UNDERGRAD',
    name: 'BSc IT (Honours)',
    issuer: 'S. K. Somaiya Degree College, SVU, Mumbai',
    date: '2022 – 2025',
    status: '9.39 CGPA',
    skills: 'First-Class Honours',
    accent: 'blue',
  },
  {
    group: 'EDUCATION',
    tag: 'HSC (12TH)',
    name: 'Higher Secondary Certificate',
    issuer: 'S K Somaiya Vinay Mandir Junior College',
    date: '2020 – 2022',
    status: '64%',
    skills: 'Science Stream',
    accent: 'blue',
  },
  {
    group: 'EDUCATION',
    tag: 'SSC (10TH)',
    name: 'Secondary School Certificate',
    issuer: 'A.F.A.C. English School',
    date: '2019 – 2020',
    status: '88.40%',
    skills: 'General Curriculum',
    accent: 'blue',
  },

  // LEADERSHIP & MORE (Workshops, Seminars, Leadership, Memberships, General)
  {
    group: 'LEADERSHIP & MORE',
    tag: 'LEADERSHIP',
    name: 'Leadership Styles, Behaviors, and Approaches',
    issuer: 'Project Management Institute',
    date: 'Jun 2026',
    skills: 'Team Leadership',
    accent: 'red',
  },
  {
    group: 'LEADERSHIP & MORE',
    tag: 'MANAGEMENT',
    name: 'Event Planning Foundations',
    issuer: 'PMI / NASBA',
    date: 'Jun 2026',
    skills: 'Event Management',
    accent: 'red',
  },
  {
    group: 'LEADERSHIP & MORE',
    tag: 'MARKETING',
    name: 'Google Ads Display Certification',
    issuer: 'Google',
    date: 'Feb 2024',
    expires: 'Feb 2025',
    skills: 'Digital Marketing',
    accent: 'blue',
  },
  {
    group: 'LEADERSHIP & MORE',
    tag: 'WORKSHOP',
    name: 'Spring Boot Application Design Workshop',
    issuer: 'BVIMIT | RBI IT Pvt. Ltd.',
    date: 'Dec 2025',
    status: 'COMPLETED',
    skills: 'Spring Boot, Java Architecture',
    accent: 'blue',
  },
  {
    group: 'LEADERSHIP & MORE',
    tag: 'SEMINAR',
    name: 'AI Models in Real-World Applications',
    issuer: 'BVIMIT',
    date: 'Mar 2026',
    status: 'COMPLETED',
    skills: 'Applied AI Models',
    accent: 'blue',
  },
  {
    group: 'LEADERSHIP & MORE',
    tag: 'MEMBERSHIP',
    name: 'Indian Society for Technical Education (ISTE)',
    issuer: 'ISTE Student Member',
    date: 'Dec 2025 – Dec 2027',
    status: 'ACTIVE',
    accent: 'red',
  },
  {
    group: 'LEADERSHIP & MORE',
    tag: 'LANGUAGE',
    name: 'Basic French Course For Beginners',
    issuer: 'Cursa',
    date: 'Jul 2024',
    skills: 'French',
    link: 'https://cursacertificates.s3.amazonaws.com/cert_01b73d04860730c31932f124c62dfbbe.png?time=1722162166',
    accent: 'blue',
  },
  {
    group: 'LEADERSHIP & MORE',
    tag: 'SKILL',
    name: 'Typing Speed Certification',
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
  { id: 'EDUCATION', label: 'EDUCATION' },
  { id: 'LEADERSHIP & MORE', label: 'LEADERSHIP & MORE' },
  { id: 'ALL', label: 'ALL' },
];

export default function AchievementsSection() {
  const [filter, setFilter] = useState<FilterTab>('FEATURED');

  const counts = useMemo(() => {
    const map: Record<FilterTab, number> = {
      FEATURED: CREDENTIALS.filter(c => c.featured).length,
      'DESIGN & UX': CREDENTIALS.filter(c => c.group === 'DESIGN & UX').length,
      'TECH & AI': CREDENTIALS.filter(c => c.group === 'TECH & AI').length,
      HACKATHONS: CREDENTIALS.filter(c => c.group === 'HACKATHONS').length,
      'DATA & BI': CREDENTIALS.filter(c => c.group === 'DATA & BI').length,
      EDUCATION: CREDENTIALS.filter(c => c.group === 'EDUCATION').length,
      'LEADERSHIP & MORE': CREDENTIALS.filter(c => c.group === 'LEADERSHIP & MORE').length,
      ALL: CREDENTIALS.length,
    };
    return map;
  }, []);

  const visibleItems = useMemo(() => {
    if (filter === 'FEATURED') return CREDENTIALS.filter(c => c.featured);
    if (filter === 'ALL') return CREDENTIALS;
    return CREDENTIALS.filter(c => c.group === filter);
  }, [filter]);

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

        {/* 2. CURATED CREDENTIALS & HACKATHONS (UNIFIED GRID) */}
        <div className="flex flex-col gap-10 mt-8 border-t border-[#ffffff10] pt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <header className="flex flex-col gap-2">
              <span className="font-mono text-[#1e90ff] text-sm font-bold tracking-wider">
                &gt; CREDENTIALS.LOG
              </span>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">
                Certifications &amp; Hackathons
              </h2>
            </header>
            <p className="font-mono text-xs md:text-sm text-[#888899] tracking-wider uppercase">
              {filter === 'FEATURED'
                ? `Curated Highlights (${visibleItems.length} of ${CREDENTIALS.length})`
                : `Showing ${visibleItems.length} ${visibleItems.length === 1 ? 'record' : 'records'}`}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 font-mono text-xs md:text-sm" role="group" aria-label="Credential filters">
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

          {/* Unified Responsive Grid — All Credentials & Hackathons Share Identical Structure */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleItems.map((item, idx) => {
                const isRed = item.accent === 'red';
                const accentHex = isRed ? '#ff2020' : '#1e90ff';

                return (
                  <div
                    key={`${item.name}-${idx}`}
                    className={`group relative flex flex-col justify-between rounded-lg p-6 bg-[#0b0818]/85 backdrop-blur-md border transition-all duration-300 hover:-translate-y-1 ${
                      isRed
                        ? 'border-white/10 hover:border-[#ff2020]/60 hover:shadow-[0_12px_30px_-10px_rgba(255,32,32,0.25)]'
                        : 'border-white/10 hover:border-[#1e90ff]/60 hover:shadow-[0_12px_30px_-10px_rgba(30,144,255,0.25)]'
                    }`}
                  >
                    {/* Subtle Top Accent Bar */}
                    <div
                      className="absolute top-0 left-6 right-6 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: `linear-gradient(90deg, ${accentHex}, transparent)` }}
                    />

                    <div>
                      {/* Meta Row */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`font-mono text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-sm border ${
                            isRed
                              ? 'text-[#ff2020] border-[#ff2020]/40 bg-[#ff2020]/10'
                              : 'text-[#1e90ff] border-[#1e90ff]/40 bg-[#1e90ff]/10'
                          }`}
                        >
                          {item.tag}
                        </span>
                        <span className="font-mono text-xs text-[#64748b]">{item.date}</span>
                      </div>

                      {/* Title & Issuer */}
                      <h3 className="text-lg font-bold text-white leading-snug mb-1.5 group-hover:text-white transition-colors">
                        {item.name}
                      </h3>
                      <p className="font-mono text-xs text-[#94a3b8] mb-4">
                        {item.issuer}
                      </p>

                      {/* Skills / Focus */}
                      {item.skills && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {item.skills.split(',').map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-[11px] font-mono text-[#cbd5e1] bg-white/5 border border-white/10 px-2 py-0.5 rounded-sm"
                            >
                              {skill.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Footer Bar */}
                    <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] text-[#64748b] truncate">
                        {item.status
                          ? item.status
                          : item.credentialId
                            ? `ID: ${item.credentialId}`
                            : item.expires
                              ? `EXP: ${item.expires}`
                              : 'VERIFIED'}
                      </span>

                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className={`font-mono text-xs font-bold tracking-wider px-3 py-1.5 rounded-sm border transition-all duration-200 shrink-0 ${
                            isRed
                              ? 'border-[#ff2020]/60 text-[#ff2020] hover:bg-[#ff2020] hover:text-black'
                              : 'border-[#1e90ff]/60 text-[#1e90ff] hover:bg-[#1e90ff] hover:text-black'
                          }`}
                        >
                          VERIFY ↗
                        </a>
                      ) : (
                        <span
                          className={`font-mono text-[11px] tracking-wider uppercase ${
                            isRed ? 'text-[#ff2020]/70' : 'text-[#1e90ff]/70'
                          }`}
                        >
                          ✓ RECORDED
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Subtle Archive Expansion Prompt on Curated View */}
          {filter === 'FEATURED' && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
              <p className="font-mono text-xs text-[#64748b]">
                Showing top curated credentials across UX, Engineering, and Hackathons to keep the view focused.
              </p>
              <button
                onClick={() => setFilter('ALL')}
                className="font-mono text-xs tracking-widest uppercase px-4 py-2 border border-white/15 text-[#cbd5e1] hover:border-[#1e90ff] hover:text-[#1e90ff] transition-colors rounded-sm shrink-0"
              >
                VIEW FULL ARCHIVE ({CREDENTIALS.length}) &rarr;
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
