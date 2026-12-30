import { Link } from 'react-router';
import { Youtube, Facebook, Instagram } from 'lucide-react';

const channels = [
  'Garuda News',
  'Garuda Bhakthi',
  'Garuda Entertainment',
  'Garuda Sports',
  'Garuda Explorer',
  'Garuda Public Eye',
];

const quickLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Services', href: '/services' },
  { label: 'Media Network', href: '/media-network' },
  { label: 'Experience', href: '/experience' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#060e1a', borderTop: '1px solid rgba(30,58,95,0.5)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-5">
              <img
                src="/airo-assets/images/logo/horizontal"
                alt="Garuda Media Group"
                className="block h-auto max-h-10 w-auto max-w-[180px] object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#94A3B8' }}>
              Andhra Pradesh &amp; Telangana's premier multimedia production, broadcasting and communications group.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: Youtube, label: 'YouTube' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Instagram, label: 'Instagram' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-sm transition-all duration-200 hover:opacity-80"
                  style={{ background: 'rgba(26,75,156,0.3)', border: '1px solid rgba(26,75,156,0.5)', color: '#94A3B8' }}
                >
                  <Icon size={16} />
                </a>
              ))}
              {/* X (Twitter) */}
              <a
                href="#"
                aria-label="X (Twitter)"
                className="w-9 h-9 flex items-center justify-center rounded-sm transition-all duration-200 hover:opacity-80"
                style={{ background: 'rgba(26,75,156,0.3)', border: '1px solid rgba(26,75,156,0.5)', color: '#94A3B8' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: '#CC1F2D' }}>
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: '#94A3B8' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Media Network */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: '#CC1F2D' }}>
              Our Media Network
            </h3>
            <ul className="flex flex-col gap-2">
              {channels.map((ch) => (
                <li key={ch}>
                  <Link
                    to="/media-network"
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: '#94A3B8' }}
                  >
                    {ch}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: '#CC1F2D' }}>
              Contact
            </h3>
            <div className="flex flex-col gap-3 text-sm" style={{ color: '#94A3B8' }}>
              <p>Andhra Pradesh &amp; Telangana, India</p>
              <p>
                <a href="https://garudamediagroup.in" className="hover:text-white transition-colors duration-200">
                  garudamediagroup.in
                </a>
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2 text-xs font-semibold tracking-wider text-white transition-opacity duration-200 hover:opacity-80"
                style={{ background: '#CC1F2D', borderRadius: '2px', width: 'fit-content' }}
              >
                SEND ENQUIRY
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ borderTop: '1px solid rgba(30,58,95,0.4)', color: '#4A5568' }}
        >
          <p>© {new Date().getFullYear()} Garuda Media Group. All rights reserved.</p>
          <p>Andhra Pradesh &amp; Telangana, India</p>
        </div>
      </div>
    </footer>
  );
}
