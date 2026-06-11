import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          padding: scrolled ? '0.8rem 0' : '1.4rem 0',
          background: scrolled
            ? 'rgba(10,22,40,0.97)'
            : 'linear-gradient(180deg, rgba(10,22,40,0.9) 0%, transparent 100%)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,146,42,0.15)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <div style={{
          maxWidth: 1240, margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: 38, height: 38,
              background: 'linear-gradient(135deg, #c8922a, #e8a830)',
              borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '1.1rem',
              color: '#0a1628',
              letterSpacing: '0.05em',
              boxShadow: '0 0 16px rgba(200,146,42,0.4)',
            }}>ZM</div>
            <div>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                fontSize: '1rem',
                letterSpacing: '0.08em',
                lineHeight: 1.1,
              }}>
                ZM SHIPPING
              </div>
              <div style={{
                fontSize: '0.55rem',
                letterSpacing: '0.25em',
                color: 'rgba(200,146,42,0.8)',
                textTransform: 'uppercase',
              }}>& Logistics LLC</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul style={{
            display: 'flex', gap: '2.5rem', listStyle: 'none',
            alignItems: 'center',
          }} className="desktop-nav">
            {NAV_LINKS.map(link => {
              const active = location.pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: active ? '#c8922a' : 'rgba(255,255,255,0.8)',
                      position: 'relative',
                      paddingBottom: 4,
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => !active && (e.target.style.color = '#fff')}
                    onMouseLeave={e => !active && (e.target.style.color = 'rgba(255,255,255,0.8)')}
                  >
                    {link.label}
                    {active && (
                      <motion.div
                        layoutId="nav-underline"
                        style={{
                          position: 'absolute', bottom: 0, left: 0, right: 0,
                          height: 2,
                          background: 'linear-gradient(90deg, #c8922a, #e8a830)',
                          borderRadius: 1,
                        }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(200,146,42,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '0.55rem 1.4rem',
                    background: 'linear-gradient(135deg, #c8922a, #e8a830)',
                    color: '#0a1628',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    borderRadius: 4,
                  }}
                >
                  Get Quote
                </motion.button>
              </Link>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(m => !m)}
            style={{ display: 'none', flexDirection: 'column', gap: 5, padding: 8 }}
            className="hamburger"
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map(i => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 0 ? { rotate: 45, y: 7 }
                    : i === 1 ? { opacity: 0 }
                    : { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                style={{
                  display: 'block', width: 24, height: 2,
                  background: '#c8922a', borderRadius: 1,
                }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: 64, left: 0, right: 0,
              zIndex: 999,
              background: 'rgba(10,22,40,0.98)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(200,146,42,0.2)',
              padding: '1.5rem 2rem',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={link.path}
                  style={{
                    display: 'block',
                    padding: '1rem 0',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '1.4rem',
                    letterSpacing: '0.15em',
                    color: location.pathname === link.path ? '#c8922a' : '#fff',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
