
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Media Network', href: '/media-network' },
  { label: 'Experience', href: '/experience' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () =>
      window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(10,22,40,0.98)'
          : '#0A1628',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: '1px solid rgba(30,58,95,0.4)',
      }}
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between gap-4 h-24 md:h-32">

          {/* Garuda Logo */}

          <Link
            to="/"
            className="flex items-center justify-center shrink-0 bg-white h-20 w-36 md:h-28 md:w-44 p-1"
            aria-label="Garuda Media Group — Home"
          >
            <img
              src="/airo-assets/images/logo/horizontal"
              alt="Garuda Media Group"
              className="block w-full h-full object-contain"
              loading="eager"
              style={{
                imageRendering: 'auto',
              }}
            />
          </Link>

          {/* Desktop Navigation */}

          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-1"
          >

            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:text-white"
                  style={{
                    color: isActive
                      ? '#CC1F2D'
                      : 'rgba(255,255,255,0.85)',
                  }}
                >

                  {link.label}

                  <span
                    className="absolute bottom-0 left-3 right-3 h-0.5 transition-all duration-300 origin-left"
                    style={{
                      background: '#CC1F2D',
                      transform: isActive
                        ? 'scaleX(1)'
                        : 'scaleX(0)',
                    }}
                  />

                </Link>
              );
            })}

            <Link
              to="/contact"
              className="ml-3 px-5 py-3 text-sm font-semibold tracking-wider text-white whitespace-nowrap hover:opacity-90"
              style={{
                background: '#CC1F2D',
                borderRadius: '2px',
              }}
            >
              GET IN TOUCH
            </Link>

          </nav>

          {/* Mobile Menu Button */}

          <button
            type="button"
            className="xl:hidden p-2 text-white"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen
              ? <X size={28} />
              : <Menu size={28} />
            }
          </button>

        </div>

      </div>

      {/* Mobile Navigation */}

      <AnimatePresence>

        {mobileOpen && (

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.25,
              ease: 'easeOut',
            }}
            className="xl:hidden overflow-hidden"
            style={{
              background: '#0A1628',
              borderTop: '1px solid rgba(30,58,95,0.5)',
            }}
          >

            <nav
              aria-label="Mobile navigation"
              className="px-4 py-4 flex flex-col gap-1"
            >

              {navLinks.map((link) => {

                const isActive =
                  location.pathname === link.href;

                return (

                  <Link
                    key={link.href}
                    to={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className="px-3 py-3 text-sm font-medium border-l-2 transition-all duration-200"
                    style={{
                      color: isActive
                        ? '#CC1F2D'
                        : 'rgba(255,255,255,0.85)',
                      borderColor: isActive
                        ? '#CC1F2D'
                        : 'transparent',
                    }}
                  >
                    {link.label}
                  </Link>

                );
              })}

              <Link
                to="/contact"
                className="mt-3 px-5 py-3 text-sm font-semibold text-white text-center"
                style={{ background: '#CC1F2D' }}
              >
                GET IN TOUCH
              </Link>

            </nav>

          </motion.div>

        )}

      </AnimatePresence>

    </header>
  );
}
