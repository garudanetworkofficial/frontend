
import { Link, useLocation } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import {
  ArrowRight, Video, RadioTower, Tv, Globe, Palette,
  Clapperboard, Briefcase, Film, Landmark, BarChart3,
  Camera, FileText, Trophy, Compass, Eye
} from 'lucide-react';

const red = '#CC1F2D';
const navy = '#0A1628';
const panel = '#101D30';

const services = [
  {
    title: 'Video Production',
    icon: Video,
    description: 'Professional audiovisual production that transforms ideas into impactful visual stories.',
    features: ['Corporate & Institutional Films', 'Government Documentaries', 'Promotional Films', 'Interviews & Podcasts', 'Full HD & 4K Production'],
  },
  {
    title: 'Live Broadcasting',
    icon: RadioTower,
    description: 'End-to-end broadcasting and professional live streaming solutions.',
    features: ['1–10 Camera Production', 'OB Vans & Broadcast Equipment', 'Multi-Camera Live Switching', 'Drone Live Broadcasting', 'Live Graphics & Digital Streaming'],
  },
  {
    title: 'Channel Management',
    icon: Tv,
    description: 'Comprehensive management of television and digital media channels.',
    features: ['Channel Operations', 'Editorial Planning', 'Content Production', 'Programming & Distribution', 'Audience Development'],
  },
  {
    title: 'Digital Communications',
    icon: Globe,
    description: 'Integrated digital communication solutions for institutions and enterprises.',
    features: ['Social Media Management', 'Digital Campaigns', 'YouTube Management & SEO', 'Website Content Management', 'Performance Analytics'],
  },
  {
    title: 'Creative Services',
    icon: Palette,
    description: 'Innovative visual communication and professional creative solutions.',
    features: ['Corporate Branding', 'Graphic Design', 'Motion Graphics', 'Posters & Infographics', 'Multilingual Creatives'],
  },
  {
    title: 'AI Filmmaking',
    icon: Clapperboard,
    description: 'Next-generation filmmaking combining artificial intelligence with human creativity.',
    features: ['AI-Assisted Cinematic Films', 'AI Visual Storytelling', 'Virtual Characters', 'AI Voiceovers & Animation', 'AI Promotional Films'],
  },
  {
    title: 'Media Consultancy',
    icon: Briefcase,
    description: 'Professional media advisory and communication strategy services.',
    features: ['Media Strategy', 'Communication Planning', 'Brand Positioning', 'Infrastructure Advisory', 'Digital Media Consultancy'],
  },
  {
    title: 'Editing & Post-Production',
    icon: Film,
    description: 'Professional editing solutions for broadcast, corporate and digital content.',
    features: ['Video & Multi-Camera Editing', 'Colour Grading', 'Sound Design', 'Visual Effects & Subtitles', 'Reels, Shorts & Same-Day Edits'],
  },
  {
    title: 'Government & Institutional Communications',
    icon: Landmark,
    description: 'Structured communication solutions for government departments and public institutions.',
    features: ['Government Documentation', 'Public Awareness Campaigns', 'Development Films', 'Departmental Communications', 'Institutional Outreach'],
  },
  {
    title: 'Strategic Outreach & Media Monitoring',
    icon: BarChart3,
    description: 'Communication and monitoring solutions for effective public engagement.',
    features: ['Communication Command Centres', 'Media Monitoring', 'Public Feedback Analysis', 'Stakeholder Engagement', 'Performance Reporting'],
  },
  {
    title: 'Event Media Management',
    icon: Camera,
    description: 'Complete professional media support for major events.',
    features: ['Government & Corporate Events', 'Conferences & Summits', 'Sports Tournaments', 'Religious & Cultural Events', 'Photography & Highlights'],
  },
  {
    title: 'Content Development & Distribution',
    icon: FileText,
    description: 'Integrated content solutions from research to audience delivery.',
    features: ['Research & Scriptwriting', 'Editorial Content', 'Telugu & English Voiceovers', 'Multilingual Production', 'Digital Media Distribution'],
  },
];

const channels = [
  {
    title: 'Garuda News',
    icon: FileText,
    description: 'News, current affairs, government updates, exclusive interviews and live coverage.',
  },
  {
    title: 'Garuda Entertainment',
    icon: Clapperboard,
    description: 'Cinema news, celebrity interviews, movie promotions and entertainment events.',
  },
  {
    title: 'Garuda Bhakthi',
    icon: Landmark,
    description: 'Temple live broadcasts, spiritual programmes, festivals and Indian traditions.',
  },
  {
    title: 'Garuda Sports',
    icon: Trophy,
    description: 'Sports news, tournament coverage, match highlights and player interviews.',
  },
  {
    title: 'Garuda Explorer',
    icon: Compass,
    description: 'Travel, heritage, history, culture, science, nature and informative documentaries.',
  },
  {
    title: 'Garuda Public Eye',
    icon: Eye,
    description: 'Public-interest stories, civic issues, community voices and social awareness.',
  },
];

const projects = [
  {
    title: 'Vijayawada Sharannavarathri',
    category: 'Devotional Broadcasting',
    icon: Landmark,
    description: 'Multi-day live coverage, devotional content, festival documentation and digital production.',
  },
  {
    title: 'Nasha Mukt Hyderabad Sankalp Yatra',
    category: 'Public Awareness & Outreach',
    icon: Camera,
    description: 'Media coverage, campaign content, interviews, event highlights and social media communication.',
  },
  {
    title: 'CII Partnership Summit',
    category: 'Corporate & Institutional Events',
    icon: Briefcase,
    description: 'Professional event coverage, corporate communications and digital content production.',
  },
  {
    title: 'Sports & Tournament Coverage',
    category: 'Sports Media',
    icon: Trophy,
    description: 'Cricket and tennis event coverage, player interviews, highlights and sports content.',
  },
  {
    title: 'Government & Institutional Programmes',
    category: 'Public Communications',
    icon: Landmark,
    description: 'Government events, press conferences, institutional documentation and public information content.',
  },
  {
    title: 'Corporate & Digital Media Production',
    category: 'Creative Production',
    icon: Video,
    description: 'Corporate films, promotional content, documentaries, interviews and digital campaigns.',
  },
];

const capabilities = [
  '1–10 Camera Production',
  'Full HD & 4K Production',
  'Multi-Camera Live Broadcasting',
  'OB Van Infrastructure',
  'Drone Live Coverage',
  'AI-Powered Filmmaking',
  'Same-Day Editing',
  'Multilingual Content',
  'Pan-India Service Capability',
];

function Hero({ label, title, description }: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="text-center px-6 pt-36 pb-16">
      <p className="text-xs font-semibold uppercase tracking-widest mb-5"
        style={{ color: red }}>
        {label}
      </p>
      <h1 className="text-4xl md:text-6xl font-bold max-w-5xl mx-auto mb-6"
        style={{ fontFamily: 'var(--font-heading)' }}>
        {title}
      </h1>
      <p className="max-w-3xl mx-auto text-sm md:text-lg leading-relaxed"
        style={{ color: '#94A3B8' }}>
        {description}
      </p>
    </section>
  );
}

function ContactCTA({ title = 'Your Vision. Our Expertise.' }: {
  title?: string;
}) {
  return (
    <section className="px-6 py-20 text-center"
      style={{ background: '#022B6F' }}>
      <h2 className="text-3xl md:text-5xl font-bold mb-5"
        style={{ fontFamily: 'var(--font-heading)' }}>
        {title}
      </h2>
      <p className="text-slate-200 mb-8">
        Partner with Garuda Media Group for complete media and communication solutions.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/contact"
          className="px-7 py-4 text-sm font-semibold inline-flex items-center gap-2"
          style={{ background: red }}>
          Get in Touch <ArrowRight size={16} />
        </Link>
        <a href="https://wa.me/919736767345"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white px-7 py-4 text-sm font-semibold hover:bg-white hover:text-slate-900 transition-all">
          WhatsApp Our Team
        </a>
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services — Garuda Media Group</title>
        <meta name="description" content="Professional media production, live broadcasting, AI filmmaking, digital communications and strategic outreach." />
      </Helmet>

      <main style={{ background: navy, color: 'white' }}>

        <Hero
          label="Our Expertise"
          title="End-to-End Media & Communication Solutions"
          description="From concept to creation, broadcasting to distribution, Garuda Media Group delivers integrated media, creative production and strategic communications."
        />

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title}
                  className="p-7 border border-slate-700 hover:border-red-600 transition-all"
                  style={{ background: panel, borderTop: `3px solid ${red}` }}>
                  <Icon size={32} className="mb-5" style={{ color: red }} />
                  <h2 className="font-bold text-xl mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    {service.title}
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                        <span style={{ color: red }}>✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="px-6 py-16" style={{ background: panel }}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
              Technical & Production Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {capabilities.map((item) => (
                <div key={item}
                  className="p-5 text-center border border-slate-700 font-semibold text-sm"
                  style={{ background: navy }}>
                  {item}
                </div>
              ))}
            </div>
            <p className="text-slate-400 text-center text-sm mt-8">
              Technical and broadcasting infrastructure supported by our parent company,
              Saicom Digital Broadcasting.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Our Working Process
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Understand', 'Strategise', 'Create', 'Produce', 'Distribute', 'Evaluate'].map((step, index) => (
              <div key={step}
                className="p-5 text-center border border-slate-700"
                style={{ background: panel }}>
                <div className="text-2xl font-bold mb-3" style={{ color: red }}>
                  {String(index + 1).padStart(2, '0')}
                </div>
                <p className="text-sm font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <ContactCTA />
      </main>
    </>
  );
}

function MediaNetworkPage() {
  return (
    <>
      <Helmet>
        <title>Media Network — Garuda Media Group</title>
        <meta name="description" content="Explore Garuda News, Entertainment, Bhakthi, Sports, Explorer and Public Eye." />
      </Helmet>
      <main style={{ background: navy, color: 'white' }}>

        <Hero
          label="Our Media Network"
          title="One Network. Diverse Voices."
          description="Six specialised digital media platforms connecting audiences through news, entertainment, spirituality, sports, exploration and public-interest content."
        />

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <article key={channel.title}
                  className="border border-slate-700 text-center p-10 hover:border-red-600 transition-all"
                  style={{ background: panel, borderTop: `3px solid ${red}` }}>
                  <Icon size={48} className="mx-auto mb-6" style={{ color: red }} />
                  <h2 className="text-2xl font-bold mb-4"
                    style={{ fontFamily: 'var(--font-heading)' }}>
                    {channel.title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {channel.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="text-center px-6 py-16" style={{ background: panel }}>
          <h2 className="text-3xl font-bold mb-5">
            Connect With Garuda
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-8">
            Explore our digital content and discover opportunities for brand collaborations,
            media partnerships and content distribution.
          </p>
          <a href="https://www.youtube.com/@garudanetwork"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 font-semibold text-sm"
            style={{ background: red }}>
            Visit Garuda on YouTube <ArrowRight size={16} />
          </a>
        </section>

        <ContactCTA title="Partner With Our Media Network" />
      </main>
    </>
  );
}

function ExperiencePage() {
  return (
    <>
      <Helmet>
        <title>Our Experience — Garuda Media Group</title>
        <meta name="description" content="Selected media production, broadcasting, events and communications experience across Garuda Media Group and Saicom." />
      </Helmet>

      <main style={{ background: navy, color: 'white' }}>

        <Hero
          label="Our Experience"
          title="Expertise in Action"
          description="Professional media production and broadcasting experience across government, corporate, cultural, devotional and sporting events."
        />

        <section className="max-w-7xl mx-auto px-6 pb-20">

          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Selected Experience
          </h2>
          <p className="text-slate-400 text-sm mb-10">
            Highlights from the Garuda Media Group and Saicom broadcasting ecosystem.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article key={project.title}
                  className="p-8 border border-slate-700 hover:border-red-600 transition-all"
                  style={{ background: panel, borderTop: `3px solid ${red}` }}>
                  <Icon size={36} className="mb-5" style={{ color: red }} />
                  <p className="text-xs uppercase font-semibold tracking-wider mb-3"
                    style={{ color: red }}>
                    {project.category}
                  </p>
                  <h3 className="text-xl font-bold mb-4">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio"
              className="inline-flex gap-2 items-center px-7 py-4 text-sm font-semibold border border-slate-500 hover:border-white transition-all">
              Explore Our Portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="px-6 py-16 text-center" style={{ background: panel }}>
          <h2 className="text-3xl font-bold mb-10">
            Industries We Serve
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto gap-4">
            {[
              'Government Departments',
              'Public Institutions',
              'Corporate Enterprises',
              'Sports Organisations',
              'Religious & Cultural Institutions',
              'Media & Entertainment',
              'Educational Institutions',
              'Event Management Companies',
              'Community Organisations'
            ].map((industry) => (
              <div key={industry}
                className="border border-slate-700 p-5 text-sm font-semibold"
                style={{ background: navy }}>
                {industry}
              </div>
            ))}
          </div>
        </section>

        <ContactCTA title="Let Our Experience Work for You" />

      </main>
    </>
  );
}

const pageNames: Record<string, string> = {
  '/about': 'About Us',
  '/services': 'Our Services',
  '/media-network': 'Our Media Network',
  '/experience': 'Our Experience',
  '/leadership': 'Leadership',
  '/portfolio': 'Portfolio',
  '/contact': 'Contact Us',
};

export default function PlaceholderPage() {
  const location = useLocation();
  const path = location.pathname.replace(/\/+$/, '') || '/';

  if (path === '/services') return <ServicesPage />;
  if (path === '/media-network') return <MediaNetworkPage />;
  if (path === '/experience') return <ExperiencePage />;

  const name = pageNames[path] ?? 'Page';

  return (
    <>
      <Helmet>
        <title>{name} — Garuda Media Group</title>
      </Helmet>
      <main>
        <section className="min-h-screen flex items-center justify-center px-6"
          style={{ background: navy, paddingTop: '80px' }}>
          <div className="text-center">
            <p className="text-xs tracking-widest uppercase mb-6"
              style={{ color: red }}>
              Coming Soon
            </p>
            <h1 className="text-5xl font-bold text-white mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}>
              {name}
            </h1>
            <Link to="/"
              className="inline-flex gap-2 items-center px-7 py-4 text-white text-sm font-semibold"
              style={{ background: red }}>
              Back to Home <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
