import { useRef } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { leadership } from 'virtual:content';

// Local images
import shivaramPhoto from '../../shivaramsir.jpeg';
import ganeshPhoto from '../../ganeshsir.jpeg';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function RevealSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-80px',
  });

  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function LeadershipPage() {
  const site = 'https://garudamediagroup.in';
  const url = `${site}/leadership`;

  return (
    <>
      <Helmet>
        <title>
          Our Founders & Leadership — Garuda Media Group
        </title>

        <meta
          name="description"
          content="Meet the co-founders of Garuda Media Group — Mr. Sivaram Prasad (CEO) and Mr. P. Ganesh Kumar (CTO). Two visionaries driving Andhra Pradesh & Telangana's premier media organisation."
        />

        <link rel="canonical" href={url} />

        <meta
          property="og:title"
          content="Our Founders & Leadership — Garuda Media Group"
        />

        <meta
          property="og:description"
          content="Meet the co-founders of Garuda Media Group — Mr. Sivaram Prasad (CEO) and Mr. P. Ganesh Kumar (CTO)."
        />

        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta
          name="twitter:card"
          content="summary_large_image"
        />
      </Helmet>

      <main>
        {/* HERO SECTION */}

        <section
          className="relative flex items-center overflow-hidden"
          style={{
            minHeight: '420px',
            paddingTop: '128px',
            background:
              'linear-gradient(135deg, #080f1d 0%, #0A1628 60%, #0d1e38 100%)',
          }}
        >
          {/* Decorative grid */}

          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(26,75,156,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(26,75,156,0.6) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />

          {/* Red accent glow */}

          <div
            className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, #CC1F2D 0%, transparent 70%)',
              transform: 'translate(30%, -30%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                ease: 'easeOut' as const,
              }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="h-px w-10"
                  style={{ background: '#CC1F2D' }}
                />

                <span
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: '#CC1F2D' }}
                >
                  {leadership.hero.eyebrow}
                </span>
              </div>

              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl"
                style={{
                  fontFamily: 'var(--font-heading)',
                }}
              >
                {leadership.hero.headline}
              </h1>

              <p
                className="text-base sm:text-lg max-w-2xl leading-relaxed"
                style={{
                  color: 'rgba(255,255,255,0.7)',
                }}
              >
                {leadership.hero.subheadline}
              </p>
            </motion.div>
          </div>
        </section>

        {/* FOUNDER PROFILES */}

        <section
          style={{ background: '#0A1628' }}
          className="py-24 md:py-32"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-20">
              {leadership.founders.map((founder, idx) => (
                <RevealSection key={founder.id}>
                  <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden ${
                      idx % 2 === 1 ? 'lg:[direction:rtl]' : ''
                    }`}
                    style={{
                      border: '1px solid rgba(30,58,95,0.5)',
                      borderRadius: '2px',
                    }}
                  >
                    {/* PHOTO PANEL */}

                    <motion.div
                      variants={fadeUp}
                      className="relative overflow-hidden"
                      style={{
                        minHeight: '480px',
                        direction: 'ltr',
                      }}
                    >
                      {/* Local portrait photographs */}

                      <img
                        src={
                          idx === 0
                            ? shivaramPhoto
                            : ganeshPhoto
                        }
                        alt={founder.photoAlt}
                        loading="lazy"
                        fetchPriority="auto"
                        width={600}
                        height={800}
                        className="w-full h-full object-cover object-top"
                        style={{
                          minHeight: '480px',
                          display: 'block',
                        }}
                      />

                      {/* Name overlay */}

                      <div
                        className="absolute bottom-0 left-0 right-0 px-8 py-5"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(8,15,29,0.95) 0%, transparent 100%)',
                        }}
                      >
                        <p
                          className="text-xl font-bold text-white"
                          style={{
                            fontFamily: 'var(--font-heading)',
                            direction: 'ltr',
                          }}
                        >
                          {founder.name}
                        </p>

                        <p
                          className="text-xs font-semibold mt-0.5"
                          style={{
                            color: '#CC1F2D',
                            direction: 'ltr',
                          }}
                        >
                          {founder.title}
                        </p>
                      </div>

                      {/* Accent bar */}

                      <div
                        className="absolute top-0 left-0 right-0 h-1"
                        style={{
                          background:
                            'linear-gradient(to right, #CC1F2D, #1A4B9C)',
                          direction: 'ltr',
                        }}
                      />
                    </motion.div>

                    {/* CONTENT PANEL */}

                    <motion.div
                      variants={fadeUp}
                      className="flex flex-col justify-between p-10 md:p-14"
                      style={{
                        background: '#0A1628',
                        direction: 'ltr',
                      }}
                    >
                      <div>
                        {/* Founder header */}

                        <div className="mb-8">
                          <span
                            className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 mb-4"
                            style={{
                              background: 'rgba(204,31,45,0.12)',
                              color: '#CC1F2D',
                              borderRadius: '2px',
                            }}
                          >
                            {founder.focus}
                          </span>

                          <h2
                            className="text-3xl md:text-4xl font-bold text-white leading-tight mb-1"
                            style={{
                              fontFamily: 'var(--font-heading)',
                            }}
                          >
                            {founder.name}
                          </h2>

                          <p
                            className="text-sm font-semibold"
                            style={{ color: '#94A3B8' }}
                          >
                            {founder.title}
                          </p>
                        </div>

                        {/* Biography */}

                        <div className="flex flex-col gap-4 mb-8">
                          {founder.bio.map((para) => (
                            <p
                              key={para.id}
                              className="text-sm leading-relaxed"
                              style={{
                                color: 'rgba(255,255,255,0.72)',
                              }}
                            >
                              {para.text}
                            </p>
                          ))}
                        </div>

                        {/* Responsibilities */}

                        <div className="mb-8">
                          <p
                            className="text-xs font-semibold tracking-widest uppercase mb-4"
                            style={{ color: '#94A3B8' }}
                          >
                            Key Responsibilities
                          </p>

                          <ul className="flex flex-col gap-2">
                            {founder.responsibilities.map((resp) => (
                              <li
                                key={resp.id}
                                className="flex items-start gap-3"
                              >
                                <CheckCircle2
                                  size={14}
                                  className="shrink-0 mt-0.5"
                                  style={{ color: '#CC1F2D' }}
                                />

                                <span
                                  className="text-sm"
                                  style={{
                                    color: 'rgba(255,255,255,0.72)',
                                  }}
                                >
                                  {resp.text}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Founder quote */}

                      <div
                        style={{
                          borderLeft:
                            '3px solid rgba(204,31,45,0.5)',
                          paddingLeft: '16px',
                        }}
                      >
                        <blockquote
                          className="text-sm italic leading-relaxed"
                          style={{
                            color: 'rgba(255,255,255,0.55)',
                          }}
                        >
                          "{founder.statement}"
                        </blockquote>

                        <p
                          className="text-xs mt-2 font-semibold"
                          style={{ color: '#CC1F2D' }}
                        >
                          — {founder.name}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}

        <section
          style={{
            background: '#080f1d',
            borderTop: '1px solid rgba(30,58,95,0.4)',
          }}
          className="py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealSection>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <motion.h2
                    variants={fadeUp}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
                    style={{
                      fontFamily: 'var(--font-heading)',
                    }}
                  >
                    {leadership.cta.headline}
                  </motion.h2>

                  <motion.p
                    variants={fadeUp}
                    className="text-sm leading-relaxed"
                    style={{ color: '#94A3B8' }}
                  >
                    {leadership.cta.subheadline}
                  </motion.p>
                </div>

                <motion.div
                  variants={fadeUp}
                  className="flex lg:justify-end"
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 px-10 py-4 text-sm font-semibold tracking-wider text-white transition-all duration-200 hover:opacity-90 hover:gap-4"
                    style={{
                      background: '#CC1F2D',
                      borderRadius: '2px',
                    }}
                  >
                    {leadership.cta.buttonLabel}

                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </div>
            </RevealSection>
          </div>
        </section>
      </main>
    </>
  );
}