import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const PLANE_URL =
  'https://res.cloudinary.com/dsftahbrn/image/upload/q_auto/f_auto/v1781155472/Gemini_Generated_Image_1qwibh1qwibh1qwi-Photoroom_aju4sb.png';

const SERVICES = [
  {
    id: 'ocean',
    emoji: '🚢',
    title: 'Ocean Freight',
    tagline: 'FCL & LCL — Every Trade Lane',
    desc: 'From container loads to consolidated cargo, our ocean freight division connects you to every major port worldwide. We manage booking, documentation, customs, and last-mile delivery.',
    features: ['FCL & LCL shipments', 'Port-to-door delivery', 'Dangerous goods handling', 'Refrigerated cargo', 'Real-time vessel tracking', 'Bill of lading management'],
    color: '#1a6fa0',
  },
  {
    id: 'air',
    emoji: '✈️',
    title: 'Air Freight',
    tagline: 'Express & Economy Air Cargo',
    desc: 'Time-critical shipments demand a reliable air freight partner. Our relationships with 50+ airlines give you access to competitive rates and priority handling on every flight.',
    features: ['Express & standard options', 'Charter services', 'Pharma cold chain', 'High-value cargo security', 'Door-to-door delivery', 'Airline consolidation'],
    color: '#c8922a',
  },
  {
    id: 'road',
    emoji: '🚛',
    title: 'Road Transport',
    tagline: 'North America FTL & LTL',
    desc: 'Our truck freight network spans all 48 contiguous US states, Canada, and Mexico. FTL and LTL options, flatbeds, temperature-controlled, and hazmat-certified carriers.',
    features: ['FTL & LTL trucking', 'Cross-border to Canada/Mexico', 'Flatbed & specialized', 'Temperature-controlled', 'Hazmat certified', 'GPS fleet tracking'],
    color: '#2a8a60',
  },
  {
    id: 'rail',
    emoji: '🚂',
    title: 'Rail Freight',
    tagline: 'Intermodal & Bulk Rail',
    desc: 'Cost-effective rail solutions for heavy cargo across North America. Intermodal containers, auto-rack, bulk commodities — we coordinate rail with the rest of your supply chain.',
    features: ['Intermodal containers', 'Bulk commodity rail', 'Auto-rack transport', 'Coast-to-coast routes', 'Cross-border rail', 'Seamless intermodal transfer'],
    color: '#7a4acb',
  },
  {
    id: 'customs',
    emoji: '🛃',
    title: 'Customs Clearance',
    tagline: 'Compliant Import & Export',
    desc: 'Licensed customs brokers with expertise across all commodity types. We handle import/export declarations, tariff classification, bonds, and trade compliance consulting.',
    features: ['Licensed customs brokers', 'Import & export filings', 'HS code classification', 'Trade compliance consulting', 'ISF & ABI filing', 'C-TPAT certified'],
    color: '#c8922a',
  },
  {
    id: 'warehouse',
    emoji: '📦',
    title: 'Warehousing & Distribution',
    tagline: 'Strategic Storage & Fulfillment',
    desc: 'Strategically located distribution centers in Houston, Los Angeles, New York, and Miami. From simple cross-dock to full 3PL fulfillment with pick, pack, and e-commerce support.',
    features: ['Short & long-term storage', 'Pick, pack & fulfill', 'E-commerce integration', 'Vendor consolidation', 'Climate-controlled bays', 'Inventory management system'],
    color: '#1a6fa0',
  },
];

const PROCESS = [
  { step: '01', title: 'Inquiry', desc: 'Submit your shipment details and we respond with a tailored quote within 24 hours.' },
  { step: '02', title: 'Planning', desc: 'Our logistics team designs the optimal route, mode, and carrier combination for your cargo.' },
  { step: '03', title: 'Booking', desc: 'We confirm bookings, arrange pickup, and prepare all documentation on your behalf.' },
  { step: '04', title: 'In Transit', desc: 'Track your shipment in real-time through our client portal with live status updates.' },
  { step: '05', title: 'Clearance', desc: 'Our customs brokers handle all import/export formalities for smooth border crossing.' },
  { step: '06', title: 'Delivery', desc: 'Final mile delivery to your door, with proof of delivery and full documentation package.' },
];

function ServiceCard({ svc, isOpen, onToggle }) {
  return (
    <motion.div
      layout
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${isOpen ? 'rgba(200,146,42,0.4)' : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 12,
        overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
    >
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          padding: '1.8rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1.2rem',
          textAlign: 'left',
        }}
      >
        <span style={{ fontSize: '2rem', flexShrink: 0 }}>{svc.emoji}</span>
        <div style={{ flex: 1 }}>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 700,
            fontSize: '1.3rem',
            letterSpacing: '0.04em',
          }}>{svc.title}</div>
          <div style={{
            fontSize: '0.8rem',
            color: 'rgba(200,146,42,0.8)',
            marginTop: '0.15rem',
          }}>{svc.tagline}</div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ color: isOpen ? '#c8922a' : 'rgba(255,255,255,0.3)', flexShrink: 0 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            <div style={{
              padding: '0 2rem 2rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
              <p style={{
                fontSize: '0.87rem',
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.8,
                marginTop: '1.2rem',
                marginBottom: '1.5rem',
              }}>{svc.desc}</p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '0.6rem',
              }}>
                {svc.features.map(f => (
                  <div key={f} style={{
                    display: 'flex', alignItems: 'center', gap: '0.6rem',
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.7)',
                  }}>
                    <Check size={14} style={{ color: '#c8922a', flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>
              <Link to="/contact" style={{ display: 'inline-block', marginTop: '1.5rem' }}>
                <motion.button
                  whileHover={{ x: 4 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    color: '#c8922a',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Request a Quote <ArrowRight size={15} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Services() {
  const [openService, setOpenService] = useState('air');

  return (
    <div style={{ background: 'var(--navy)', paddingTop: '80px' }}>

      {/* ── HERO ── */}
      <section style={{
        position: 'relative',
        padding: '6rem 0 4rem',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(200,146,42,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,146,42,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 70% 80% at 50% 0%, black 0%, transparent 100%)',
        }} />

        {/* Plane animation */}
        <motion.img
          src={PLANE_URL}
          alt=""
          aria-hidden
          initial={{ x: '110vw', y: '-1vh' }}
          animate={{ x: '-15vw', y: '2vh' }}
          transition={{ duration: 9, ease: 'linear', delay: 1, repeat: Infinity, repeatDelay: 14 }}
          style={{
            position: 'absolute', width: 85, top: '30%',
            pointerEvents: 'none', zIndex: 2,
            filter: 'drop-shadow(0 0 8px rgba(200,146,42,0.3))',
            opacity: 0.65,
            transform: 'scaleX(-1)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '0.75rem',
              letterSpacing: '0.35em',
              color: '#c8922a',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>What We Do</div>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              letterSpacing: '0.04em',
              lineHeight: 0.95,
              maxWidth: 700,
              marginBottom: '1.5rem',
            }}>
              EVERY MODE.<br />
              <span style={{ color: '#c8922a' }}>EVERY ROUTE.</span><br />
              ONE PARTNER.
            </h1>
            <p style={{
              maxWidth: 540,
              fontSize: '0.95rem',
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.75,
            }}>
              Whether your cargo travels by sea, air, road, or rail — ZM Shipping
              has the expertise, network, and infrastructure to get it there.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ACCORDION ── */}
      <section style={{ padding: '3rem 0 6rem' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {SERVICES.map((svc, i) => (
              <ScrollReveal key={svc.id} delay={i * 0.06}>
                <ServiceCard
                  svc={svc}
                  isOpen={openService === svc.id}
                  onToggle={() => setOpenService(openService === svc.id ? null : svc.id)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section style={{
        padding: '6rem 0',
        background: 'linear-gradient(180deg, transparent, rgba(13,31,60,0.8) 40%, rgba(13,31,60,0.8) 60%, transparent)',
      }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.75rem',
                letterSpacing: '0.35em',
                color: '#c8922a',
                textTransform: 'uppercase',
                marginBottom: '0.8rem',
              }}>How It Works</div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                letterSpacing: '0.05em',
              }}>
                THE SHIPPING <span style={{ color: '#c8922a' }}>PROCESS</span>
              </h2>
            </div>
          </ScrollReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}>
            {PROCESS.map(({ step, title, desc }, i) => (
              <ScrollReveal key={step} delay={i * 0.08} direction="up">
                <motion.div
                  whileHover={{ y: -5 }}
                  style={{
                    padding: '2rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 10,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '4rem',
                    color: 'rgba(200,146,42,0.08)',
                    lineHeight: 1,
                    position: 'absolute',
                    top: 0, right: 12,
                  }}>{step}</div>
                  <div style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    letterSpacing: '0.3em',
                    color: '#c8922a',
                    textTransform: 'uppercase',
                    marginBottom: '0.6rem',
                  }}>Step {step}</div>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    letterSpacing: '0.04em',
                    marginBottom: '0.6rem',
                  }}>{title}</h3>
                  <p style={{
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.7,
                  }}>{desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <ScrollReveal>
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '0.05em',
              marginBottom: '1rem',
            }}>
              TELL US ABOUT <span style={{ color: '#c8922a' }}>YOUR SHIPMENT</span>
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '2rem',
              fontSize: '0.95rem',
            }}>Our team will design the most efficient solution for your cargo.</p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(200,146,42,0.45)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '0.9rem 2.5rem',
                  background: 'linear-gradient(135deg, #c8922a, #e8a830)',
                  color: '#0a1628',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 800,
                  fontSize: '1rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  borderRadius: 5,
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                }}
              >
                Get a Free Quote <ArrowRight size={18} />
              </motion.button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
