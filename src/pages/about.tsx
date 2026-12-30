import { useRef } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { about } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

function RevealSection({ children, className }: {children: React.ReactNode;className?: string;}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}>
      
      {children}
    </motion.div>);

}

export default function AboutPage() {
  const site = 'https://garudamediagroup.in';
  const url = `${site}/about`;

  return (
    <>
      <Helmet>
        <title>About Us — Garuda Media Group</title>
        <meta name="description" content="Learn about Garuda Media Group — Andhra Pradesh & Telangana's premier multimedia production, broadcasting and communications group. Our story, mission, values and regional presence." />
        <link rel="canonical" href={url} />
        <meta property="og:title" content="About Us — Garuda Media Group" />
        <meta property="og:description" content="Andhra Pradesh & Telangana's premier multimedia production, broadcasting and communications group. Our story, mission, values and regional presence." />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          className="relative flex items-center overflow-hidden"
          style={{ minHeight: '480px', paddingTop: '128px' }}>
          
          <div className="absolute inset-0">
            <video
              src="/airo-assets/videos/pages/about/hero"

              className="w-full h-full object-cover" autoPlay muted loop playsInline data-slot="pages/about/hero" />


            
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(10,22,40,0.94) 0%, rgba(10,22,40,0.78) 60%, rgba(10,22,40,0.90) 100%)' }} />
            
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' as const }}>
              
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10" style={{ background: '#CC1F2D' }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#CC1F2D' }}>
                  {about.hero.eyebrow}
                </span>
              </div>
              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl"
                style={{ fontFamily: 'var(--font-heading)' }}>
                
                {about.hero.headline}
              </h1>
              <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)' }}>
                {about.hero.subheadline}
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── OUR STORY ────────────────────────────────────────────────────── */}
        <section style={{ background: '#080f1d' }} className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div>
                  <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                    <span className="h-px w-10" style={{ background: '#CC1F2D' }} />
                    <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#CC1F2D' }}>
                      {about.story.sectionLabel}
                    </span>
                  </motion.div>
                  <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-5xl font-bold text-white leading-tight"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    
                    {about.story.headline}
                  </motion.h2>
                </div>
                <div className="flex flex-col gap-5">
                  {about.story.paragraphs.map((para) =>
                  <motion.p
                    key={para.id}
                    variants={fadeUp}
                    className="text-sm leading-relaxed"
                    style={{ color: 'rgba(255,255,255,0.75)' }}>
                    
                      {para.text}
                    </motion.p>
                  )}
                </div>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ── MISSION & VISION ─────────────────────────────────────────────── */}
        <section style={{ background: '#0A1628' }} className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-14">
                <span className="h-px w-10" style={{ background: '#CC1F2D' }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#CC1F2D' }}>
                  {about.mission.sectionLabel}
                </span>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: 'rgba(30,58,95,0.3)' }}>
                {about.mission.items.map((item) =>
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  className="p-8 md:p-10"
                  style={{ background: '#0A1628', borderTop: '3px solid #CC1F2D' }}>
                  
                    <h3
                    className="text-xl font-bold text-white mb-4"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    
                      {item.label}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                      {item.text}
                    </p>
                  </motion.div>
                )}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ── VALUES ───────────────────────────────────────────────────────── */}
        <section style={{ background: '#080f1d' }} className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <motion.div variants={fadeUp} className="mb-14">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-10" style={{ background: '#CC1F2D' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#CC1F2D' }}>
                    {about.values.sectionLabel}
                  </span>
                </div>
                <h2
                  className="text-4xl md:text-5xl font-bold text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}>
                  
                  {about.values.headline}
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {about.values.items.map((val, i) =>
                <motion.div
                  key={val.id}
                  variants={fadeUp}
                  className="p-7 group"
                  style={{
                    background: '#0A1628',
                    border: '1px solid rgba(30,58,95,0.5)',
                    borderRadius: '2px'
                  }}
                  whileHover={{ borderColor: 'rgba(204,31,45,0.4)', transition: { duration: 0.2 } }}>
                  
                    <div className="flex items-start gap-4">
                      <span
                      className="text-xs font-bold tabular-nums mt-0.5 shrink-0"
                      style={{ color: 'rgba(204,31,45,0.5)' }}>
                      
                        0{i + 1}
                      </span>
                      <div>
                        <h3
                        className="text-lg font-bold text-white mb-2"
                        style={{ fontFamily: 'var(--font-heading)' }}>
                        
                          {val.title}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                          {val.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ── PRESENCE & STATS ─────────────────────────────────────────────── */}
        <section
          className="relative py-24 md:py-32 overflow-hidden"
          style={{ background: '#0A1628', borderTop: '1px solid rgba(30,58,95,0.4)' }}>
          
          <div
            className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 pointer-events-none"
            style={{ background: '#1A4B9C', filter: 'blur(80px)' }} />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Left: text */}
                <div>
                  <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                    <span className="h-px w-10" style={{ background: '#CC1F2D' }} />
                    <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#CC1F2D' }}>
                      {about.presence.sectionLabel}
                    </span>
                  </motion.div>
                  <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    
                    {about.presence.headline}
                  </motion.h2>
                  {about.presence.body.map((para) =>
                  <motion.p
                    key={para.id}
                    variants={fadeUp}
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: 'rgba(255,255,255,0.75)' }}>
                    
                      {para.text}
                    </motion.p>
                  )}
                </div>

                {/* Right: stats */}
                <div className="grid grid-cols-2 gap-4">
                  {about.presence.stats.map((stat) =>
                  <motion.div
                    key={stat.id}
                    variants={fadeUp}
                    className="p-8 flex flex-col justify-center"
                    style={{
                      background: '#080f1d',
                      border: '1px solid rgba(30,58,95,0.5)',
                      borderRadius: '2px',
                      borderLeft: '3px solid #CC1F2D'
                    }}>
                    
                      <span
                      className="text-5xl font-bold leading-none mb-2"
                      style={{ fontFamily: 'var(--font-heading)', color: '#CC1F2D' }}>
                      
                        {stat.value}
                      </span>
                      <span className="text-sm font-medium" style={{ color: '#94A3B8' }}>
                        {stat.label}
                      </span>
                    </motion.div>
                  )}
                </div>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* ── FOUNDERS CALLOUT ─────────────────────────────────────────────── */}
        <section style={{ background: '#0A1628', borderTop: '1px solid rgba(30,58,95,0.4)' }} className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <motion.div variants={fadeUp} className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-10" style={{ background: '#CC1F2D' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#CC1F2D' }}>
                    Our Founders
                  </span>
                </div>
                <h2
                  className="text-3xl md:text-4xl font-bold text-white leading-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}>
                  
                  Two Visionaries. One Powerful Vision.
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                { name: 'Mr. Sivaram Prasad', title: 'Co-Founder & Chief Executive Officer (CEO)', focus: 'Business Leadership & Strategic Direction' },
                { name: 'Mr. P. Ganesh Kumar', title: 'Co-Founder & Chief Technology Officer (CTO)', focus: 'Technology & Broadcasting Infrastructure' }].
                map((f, i) =>
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-start gap-5 p-7"
                  style={{ background: '#080f1d', border: '1px solid rgba(30,58,95,0.5)', borderRadius: '2px', borderLeft: '3px solid #CC1F2D' }}>
                  
                    <div>
                      <p className="text-lg font-bold text-white mb-0.5" style={{ fontFamily: 'var(--font-heading)' }}>{f.name}</p>
                      <p className="text-xs font-semibold mb-1" style={{ color: '#CC1F2D' }}>{f.title}</p>
                      <p className="text-xs" style={{ color: '#94A3B8' }}>{f.focus}</p>
                    </div>
                  </motion.div>
                )}
              </div>
              <motion.div variants={fadeUp} className="mt-6">
                <Link
                  to="/leadership"
                  className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide transition-all duration-200 hover:gap-3"
                  style={{ color: '#CC1F2D' }}>
                  
                  View Full Leadership Profiles <ArrowRight size={15} />
                </Link>
              </motion.div>
            </RevealSection>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section style={{ background: '#080f1d', borderTop: '1px solid rgba(30,58,95,0.4)' }} className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <motion.h2
                    variants={fadeUp}
                    className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    
                    {about.cta.headline}
                  </motion.h2>
                  <motion.p variants={fadeUp} className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                    {about.cta.subheadline}
                  </motion.p>
                </div>
                <motion.div variants={fadeUp} className="flex lg:justify-end">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 px-10 py-4 text-sm font-semibold tracking-wider text-white transition-all duration-200 hover:opacity-90 hover:gap-4"
                    style={{ background: '#CC1F2D', borderRadius: '2px' }}>
                    
                    {about.cta.buttonLabel}
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </div>
            </RevealSection>
          </div>
        </section>
      </main>
    </>);

}