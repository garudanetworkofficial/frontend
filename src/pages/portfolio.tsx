
import { useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { ArrowRight, Play, Youtube } from 'lucide-react';

const RED = '#CC1F2D';
const NAVY = '#0A1628';
const DARK = '#080F1D';

const projects = [
  {
    id: 'f_lXzRgOXUs',
    title: 'Government Event',
    category: 'Government',
    description: 'Government event coverage and institutional media production.',
  },
  {
    id: 'WFqfETBD0Ug',
    title: 'Live Broadcasting',
    category: 'Live Broadcast',
    description: 'A showcase of our professional live broadcasting work.',
  },
  {
    id: 'G0dK_ystl3k',
    title: 'Corporate Film',
    category: 'Corporate',
    description: 'Corporate audiovisual production and professional visual storytelling.',
  },
  {
    id: 'tp3QBW6PEoo',
    title: 'Documentary',
    category: 'Documentary',
    description: 'Documentary filmmaking and informative visual storytelling.',
  },
  {
    id: 'c0deAnCtSkI',
    title: 'Event Coverage',
    category: 'Event Coverage',
    description: 'Professional event media coverage and audiovisual documentation.',
  },
  {
    id: 'RTLZ4-SXMcw',
    title: 'AI Filmmaking',
    category: 'AI Filmmaking',
    description: 'Creative filmmaking combining artificial intelligence and visual storytelling.',
  },
];

const categories = [
  'All Work',
  'Government',
  'Live Broadcast',
  'Corporate',
  'Documentary',
  'Event Coverage',
  'AI Filmmaking',
];

const stats = [
  { value: '6', label: 'Featured Videos' },
  { value: '6', label: 'Digital Media Brands' },
  { value: '12', label: 'Service Verticals' },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All Work');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === 'All Work' ||
      project.category === activeCategory
  );

  return (
    <>
      <Helmet>
        <title>Portfolio — Garuda Media Group</title>
        <meta
          name="description"
          content="Explore Garuda Media Group's work in video production, live broadcasting, government events, corporate films, documentaries, event coverage and AI filmmaking."
        />
        <link
          rel="canonical"
          href="https://garudamediagroup.in/portfolio"
        />
      </Helmet>

      <main style={{ background: DARK, color: '#FFFFFF' }}>

        {/* HERO */}

        <section
          className="px-6 pt-36 pb-20"
          style={{ background: NAVY }}
        >

          <div className="max-w-7xl mx-auto">

            <div className="flex items-center gap-3 mb-5">
              <span
                className="h-px w-10"
                style={{ background: RED }}
              />

              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: RED }}
              >
                Our Portfolio
              </span>
            </div>

            <h1
              className="text-4xl md:text-6xl font-bold mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Work That Speaks for Itself
            </h1>

            <p className="text-base md:text-lg max-w-3xl text-slate-400 leading-relaxed">
              A showcase of video productions, live broadcasts,
              event coverage and creative projects by
              Garuda Media Group.
            </p>

          </div>

        </section>

        {/* STATS */}

        <section
          className="border-t border-b border-slate-700"
          style={{ background: NAVY }}
        >

          <div className="max-w-7xl mx-auto grid grid-cols-3">

            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center px-3 py-8"
              >

                <div
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{
                    color: RED,
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {stat.value}
                </div>

                <p className="text-xs md:text-sm text-slate-400">
                  {stat.label}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* PORTFOLIO VIDEOS */}

        <section className="max-w-7xl mx-auto px-6 py-20">

          <div
            className="flex flex-wrap gap-2 mb-12"
            role="group"
            aria-label="Filter portfolio"
          >

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setPlayingId(null);
                }}
                className="px-4 py-3 text-xs uppercase font-semibold border transition-colors"
                style={{
                  background:
                    activeCategory === category
                      ? RED
                      : 'transparent',
                  borderColor:
                    activeCategory === category
                      ? RED
                      : '#26354B',
                  color:
                    activeCategory === category
                      ? 'white'
                      : '#94A3B8',
                }}
              >
                {category}
              </button>
            ))}

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProjects.map((project) => (

              <article
                key={project.id}
                className="flex flex-col overflow-hidden border border-slate-700"
                style={{ background: NAVY }}
              >

                <div
                  className="relative aspect-video overflow-hidden"
                  style={{ borderBottom: `3px solid ${RED}` }}
                >

                  {playingId === project.id ? (

                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src={`https://www.youtube-nocookie.com/embed/${project.id}?autoplay=1&rel=0`}
                      title={project.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />

                  ) : (

                    <button
                      type="button"
                      onClick={() => setPlayingId(project.id)}
                      className="relative w-full h-full group bg-slate-900"
                      aria-label={`Play ${project.title}`}
                    >

                      <img
                        src={`https://i.ytimg.com/vi/${project.id}/hqdefault.jpg`}
                        alt={project.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none';
                        }}
                      />

                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />

                      <div className="absolute inset-0 flex items-center justify-center">

                        <div
                          className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"
                          style={{ background: RED }}
                        >
                          <Play
                            size={28}
                            fill="white"
                            color="white"
                          />
                        </div>

                      </div>

                      <span
                        className="absolute top-3 left-3 px-3 py-1 text-xs uppercase tracking-wider font-semibold text-white"
                        style={{ background: 'rgba(10,22,40,0.9)' }}
                      >
                        {project.category}
                      </span>

                    </button>

                  )}

                </div>

                <div className="p-7 flex flex-col flex-1">

                  <h2
                    className="text-xl md:text-2xl font-bold mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {project.title}
                  </h2>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <a
                    href={`https://www.youtube.com/watch?v=${project.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 text-sm font-semibold hover:opacity-80"
                    style={{ color: RED }}
                  >
                    <Youtube size={18} />
                    Watch on YouTube
                    <ArrowRight size={14} />
                  </a>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* CONTACT */}

        <section
          className="px-6 py-20 text-center"
          style={{ background: '#022B6F' }}
        >

          <h2
            className="text-3xl md:text-5xl font-bold mb-5"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Let's Create Your Next Project
          </h2>

          <p className="text-slate-200 mb-8 max-w-2xl mx-auto">
            Partner with Garuda Media Group for professional
            production, broadcasting and creative communication.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold"
              style={{ background: RED }}
            >
              Discuss Your Project <ArrowRight size={16} />
            </Link>

            <a
              href="https://wa.me/919736767345"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white px-8 py-4 text-sm font-semibold hover:bg-white hover:text-slate-900 transition-colors"
            >
              WhatsApp Our Team
            </a>

          </div>

        </section>

      </main>
    </>
  );
}
