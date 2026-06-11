import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
// Fallback social icons as SVG if lucide doesn't export them
const SocialLinkedin = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const SocialTwitter = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const SocialFacebook = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer style={{
      background: '#060e1e',
      borderTop: '1px solid rgba(200,146,42,0.2)',
      padding: '4rem 0 2rem',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '2rem',
              letterSpacing: '0.1em',
              marginBottom: '0.5rem',
            }}>
              ZM <span style={{ color: '#c8922a' }}>SHIPPING</span>
            </div>
            <div style={{
              fontSize: '0.7rem',
              letterSpacing: '0.3em',
              color: 'rgba(200,146,42,0.7)',
              marginBottom: '1rem',
              textTransform: 'uppercase',
            }}>& Logistics LLC</div>
            <p style={{
              fontSize: '0.85rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.7,
              maxWidth: 240,
            }}>
              Global freight solutions with precision, reliability, and excellence at every mile.
            </p>
            <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.2rem' }}>
              {[SocialLinkedin, SocialTwitter, SocialFacebook].map((Icon, i) => (
                <motion.a
                  key={i} href="#"
                  whileHover={{ scale: 1.15, color: '#c8922a' }}
                  style={{
                    width: 34, height: 34,
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: 6,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '0.3em',
              color: '#c8922a',
              textTransform: 'uppercase',
              marginBottom: '1.2rem',
            }}>Navigation</h4>
            {['Home', 'About', 'Services', 'Contact'].map(item => (
              <div key={item} style={{ marginBottom: '0.6rem' }}>
                <Link
                  to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  style={{
                    fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.5)',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
                >
                  {item}
                </Link>
              </div>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '0.3em',
              color: '#c8922a',
              textTransform: 'uppercase',
              marginBottom: '1.2rem',
            }}>Services</h4>
            {['Ocean Freight', 'Air Freight', 'Road Transport', 'Rail Freight', 'Customs Clearance', 'Warehousing'].map(s => (
              <div key={s} style={{ marginBottom: '0.6rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>{s}</span>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '0.3em',
              color: '#c8922a',
              textTransform: 'uppercase',
              marginBottom: '1.2rem',
            }}>Contact</h4>
            {[
              { Icon: Phone, text: '+1 (555) 234-5678' },
              { Icon: Mail, text: 'info@zmshipping.com' },
              { Icon: MapPin, text: 'Houston, TX, USA' },
            ].map(({ Icon, text }) => (
              <div key={text} style={{
                display: 'flex', alignItems: 'flex-start', gap: '0.7rem',
                marginBottom: '0.8rem',
              }}>
                <Icon size={14} style={{ color: '#c8922a', marginTop: 3, flexShrink: 0 }} />
                <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
            © 2025 ZM Shipping & Logistics LLC. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service'].map(t => (
              <a key={t} href="#" style={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.3)',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = '#c8922a'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.3)'}
              >{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
