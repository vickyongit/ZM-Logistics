import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Globe, Shield, Clock, TrendingUp, ChevronDown, Star } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const PLANE_URL =
  'https://res.cloudinary.com/dsftahbrn/image/upload/q_auto/f_auto/v1781155472/Gemini_Generated_Image_1qwibh1qwibh1qwi-Photoroom_aju4sb.png';

const STATS = [
  { value: '30+', label: 'Countries Served' },
  { value: '50K+', label: 'Shipments/Year' },
  { value: '99.2%', label: 'On-Time Delivery' },
  { value: '18+', label: 'Years Experience' },
];

const SERVICES = [
  {
    icon: '🚢', title: 'Ocean Freight',
    desc: 'FCL & LCL container shipping across major global trade lanes with real-time tracking.',
  },
  {
    icon: '✈️', title: 'Air Freight',
    desc: 'Express and economy air cargo solutions for time-sensitive and high-value shipments.',
  },
  {
    icon: '🚛', title: 'Road Transport',
    desc: 'FTL and LTL trucking across North America with door-to-door delivery precision.',
  },
  {
    icon: '🚂', title: 'Rail Freight',
    desc: 'Cost-effective intermodal rail solutions for heavy and bulk cargo across the continent.',
  },
  {
    icon: '📦', title: 'Warehousing',
    desc: 'Strategic distribution centers with inventory management and value-added services.',
  },
  {
    icon: '🛃', title: 'Customs Clearance',
    desc: 'Licensed brokers ensuring smooth, compliant import and export documentation.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Marcus T.', role: 'Supply Chain Director',
    company: 'TechFlow Industries',
    text: 'ZM Shipping transformed our logistics. 40% reduction in freight costs and zero missed deadlines in 2 years.',
  },
  {
    name: 'Sarah K.', role: 'Operations Manager',
    company: 'Global Trade Co.',
    text: 'Their ocean freight network is unmatched. Consistent, reliable, and the team is always reachable.',
  },
  {
    name: 'David R.', role: 'CEO',
    company: 'Pacific Imports LLC',
    text: 'From customs clearance to last-mile delivery — ZM handles everything flawlessly.',
  },
];

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ''));
    const steps = 60;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setCount(Math.floor((num / steps) * i));
      if (i >= steps) { setCount(num); clearInterval(timer); }
    }, 25);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <span ref={ref}>
      {count}{target.includes('+') ? '+' : target.includes('%') ? '%' : ''}{suffix}
    </span>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(a => (a + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ background: 'var(--navy)' }}>

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Background grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(200,146,42,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,146,42,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        }} />

        {/* Glow orbs */}
        <div style={{
          position: 'absolute', top: '20%', right: '15%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(200,146,42,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', left: '5%',
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(14,143,160,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }} />

        {/* Animated plane across hero */}
        <motion.img
          src={PLANE_URL}
          alt=""
          aria-hidden
          initial={{ x: '110vw', y: '8vh', opacity: 0 }}
          animate={{ x: '-10vw', y: '2vh', opacity: [0, 0.9, 0.9, 0] }}
          transition={{ duration: 8, ease: 'linear', delay: 1.5, repeat: Infinity, repeatDelay: 12 }}
          style={{
            position: 'absolute',
            width: 100,
            pointerEvents: 'none',
            zIndex: 2,
            filter: 'drop-shadow(0 0 12px rgba(200,146,42,0.4))',
          }}
        />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="container"
          initial="hidden"
          animate="visible"
        >
          <div style={{ maxWidth: 760, paddingTop: '7rem' }}>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                background: 'rgba(200,146,42,0.1)',
                border: '1px solid rgba(200,146,42,0.3)',
                borderRadius: 20,
                padding: '0.35rem 1rem',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#c8922a' }} />
              <span style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.75rem',
                letterSpacing: '0.25em',
                color: '#c8922a',
                textTransform: 'uppercase',
              }}>Trusted Global Logistics Partner</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(3.5rem, 9vw, 7.5rem)',
                lineHeight: 0.92,
                letterSpacing: '0.03em',
                marginBottom: '1.5rem',
              }}
            >
              MOVE CARGO
              <br />
              <span style={{ color: '#c8922a' }}>ACROSS THE</span>
              <br />
              WORLD
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              style={{
                fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.75,
                maxWidth: 520,
                marginBottom: '2.5rem',
              }}
            >
              ZM Shipping & Logistics delivers end-to-end freight solutions —
              ocean, air, road, and rail — connecting your business to 150+ countries
              with precision and care.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(200,146,42,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '0.9rem 2.2rem',
                    background: 'linear-gradient(135deg, #c8922a, #e8a830)',
                    color: '#0a1628',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '1rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    borderRadius: 5,
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                  }}
                >
                  Get a Quote <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.04, borderColor: '#c8922a', color: '#c8922a' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '0.9rem 2.2rem',
                    border: '1.5px solid rgba(255,255,255,0.3)',
                    color: 'rgba(255,255,255,0.8)',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 600,
                    fontSize: '1rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    borderRadius: 5,
                    transition: 'all 0.2s',
                  }}
                >
                  Our Services
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          style={{
            position: 'absolute', bottom: 36, left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          }}
        >
          <span style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            color: 'rgba(255,255,255,0.3)',
            textTransform: 'uppercase',
          }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <ChevronDown size={18} style={{ color: 'rgba(200,146,42,0.6)' }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section style={{
        padding: '4rem 0',
        background: 'linear-gradient(90deg, rgba(200,146,42,0.08) 0%, rgba(200,146,42,0.03) 100%)',
        borderTop: '1px solid rgba(200,146,42,0.15)',
        borderBottom: '1px solid rgba(200,146,42,0.15)',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '2rem',
          }}>
            {STATS.map(({ value, label }, i) => (
              <ScrollReveal key={label} delay={i * 0.1} direction="up">
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                    color: '#c8922a',
                    lineHeight: 1,
                    marginBottom: '0.3rem',
                  }}>
                    <CountUp target={value} />
                  </div>
                  <div style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontSize: '0.8rem',
                    letterSpacing: '0.2em',
                    color: 'rgba(255,255,255,0.5)',
                    textTransform: 'uppercase',
                  }}>{label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section style={{ padding: '7rem 0' }}>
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
              }}>What We Offer</div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                letterSpacing: '0.05em',
                lineHeight: 1,
              }}>
                COMPREHENSIVE{' '}
                <span style={{ color: '#c8922a' }}>FREIGHT</span> SOLUTIONS
              </h2>
            </div>
          </ScrollReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            {SERVICES.map((svc, i) => (
              <ScrollReveal key={svc.title} delay={i * 0.08} direction="up">
                <motion.div
                  whileHover={{ y: -6, borderColor: 'rgba(200,146,42,0.5)' }}
                  style={{
                    padding: '2rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 10,
                    cursor: 'pointer',
                    transition: 'border-color 0.3s',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0,
                    height: 2,
                    background: 'linear-gradient(90deg, transparent, rgba(200,146,42,0.4), transparent)',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                  }} className="card-top-line" />
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{svc.icon}</div>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '1.3rem',
                    letterSpacing: '0.05em',
                    marginBottom: '0.6rem',
                  }}>{svc.title}</h3>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'rgba(255,255,255,0.55)',
                    lineHeight: 1.7,
                  }}>{svc.desc}</p>
                  <div style={{
                    marginTop: '1.2rem',
                    display: 'flex', alignItems: 'center', gap: '0.4rem',
                    color: '#c8922a',
                    fontSize: '0.8rem',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    letterSpacing: '0.1em',
                    fontWeight: 600,
                  }}>
                    Learn more <ArrowRight size={14} />
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{
        padding: '7rem 0',
        background: 'linear-gradient(180deg, transparent 0%, rgba(13,31,60,0.8) 50%, transparent 100%)',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}>
            <div>
              <ScrollReveal>
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: '0.75rem',
                  letterSpacing: '0.35em',
                  color: '#c8922a',
                  textTransform: 'uppercase',
                  marginBottom: '0.8rem',
                }}>Why Choose ZM</div>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                  letterSpacing: '0.04em',
                  lineHeight: 1,
                  marginBottom: '1.5rem',
                }}>
                  LOGISTICS BUILT<br />
                  <span style={{ color: '#c8922a' }}>ON TRUST</span>
                </h2>
                <p style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.8,
                  marginBottom: '2rem',
                }}>
                  With 18+ years in global freight, we've built a reputation for
                  dependability, transparency, and innovative supply chain thinking.
                  Every shipment is treated with the care it deserves.
                </p>
                <Link to="/about">
                  <motion.button
                    whileHover={{ x: 4 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.5rem',
                      color: '#c8922a',
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    About Our Company <ArrowRight size={16} />
                  </motion.button>
                </Link>
              </ScrollReveal>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {[
                { Icon: Globe, title: 'Global Network', desc: '150+ countries, 300+ ports, 50+ airline partners.' },
                { Icon: Shield, title: 'Cargo Insurance', desc: 'Full coverage options for peace of mind on every shipment.' },
                { Icon: Clock, title: 'Real-Time Tracking', desc: '24/7 visibility into your cargo location and status.' },
                { Icon: TrendingUp, title: 'Cost Optimization', desc: 'Smart routing and consolidation strategies to reduce spend.' },
              ].map(({ Icon, title, desc }, i) => (
                <ScrollReveal key={title} delay={i * 0.1} direction="left">
                  <motion.div
                    whileHover={{ x: 4, background: 'rgba(200,146,42,0.06)' }}
                    style={{
                      display: 'flex', gap: '1.2rem', alignItems: 'flex-start',
                      padding: '1.2rem',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      borderRadius: 8,
                      transition: 'all 0.3s',
                    }}
                  >
                    <div style={{
                      width: 44, height: 44,
                      background: 'rgba(200,146,42,0.12)',
                      border: '1px solid rgba(200,146,42,0.25)',
                      borderRadius: 8,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={20} style={{ color: '#c8922a' }} />
                    </div>
                    <div>
                      <div style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700, fontSize: '1rem',
                        letterSpacing: '0.05em',
                        marginBottom: '0.2rem',
                      }}>{title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>{desc}</div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '7rem 0' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
              <div style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.75rem',
                letterSpacing: '0.35em',
                color: '#c8922a',
                textTransform: 'uppercase',
                marginBottom: '0.8rem',
              }}>Client Stories</div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                letterSpacing: '0.05em',
              }}>WHAT OUR <span style={{ color: '#c8922a' }}>CLIENTS SAY</span></h2>
            </div>
          </ScrollReveal>

          <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: '1.5rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#c8922a" style={{ color: '#c8922a' }} />
                  ))}
                </div>
                <p style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                  color: 'rgba(255,255,255,0.75)',
                  lineHeight: 1.7,
                  fontStyle: 'italic',
                  marginBottom: '2rem',
                }}>
                  "{TESTIMONIALS[activeTestimonial].text}"
                </p>
                <div style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: '0.08em',
                }}>
                  {TESTIMONIALS[activeTestimonial].name}
                </div>
                <div style={{
                  fontSize: '0.8rem',
                  color: 'rgba(200,146,42,0.8)',
                  marginTop: '0.2rem',
                }}>
                  {TESTIMONIALS[activeTestimonial].role} · {TESTIMONIALS[activeTestimonial].company}
                </div>
              </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  style={{
                    width: i === activeTestimonial ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: i === activeTestimonial ? '#c8922a' : 'rgba(255,255,255,0.2)',
                    transition: 'all 0.3s',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <ScrollReveal>
            <motion.div
              whileHover={{ scale: 1.005 }}
              style={{
                padding: 'clamp(3rem, 6vw, 5rem)',
                background: 'linear-gradient(135deg, rgba(200,146,42,0.12) 0%, rgba(200,146,42,0.04) 50%, rgba(14,143,160,0.06) 100%)',
                border: '1px solid rgba(200,146,42,0.25)',
                borderRadius: 16,
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: '-30%', right: '-10%',
                width: 400, height: 400,
                background: 'radial-gradient(circle, rgba(200,146,42,0.08) 0%, transparent 70%)',
                borderRadius: '50%',
              }} />
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                letterSpacing: '0.05em',
                lineHeight: 1,
                marginBottom: '1rem',
              }}>
                READY TO SHIP?<br />
                <span style={{ color: '#c8922a' }}>LET'S TALK.</span>
              </h2>
              <p style={{
                fontSize: '1rem',
                color: 'rgba(255,255,255,0.55)',
                marginBottom: '2.5rem',
                maxWidth: 460,
                margin: '0 auto 2.5rem',
              }}>
                Get a free freight quote within 24 hours. Our logistics experts are standing by.
              </p>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(200,146,42,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '1rem 3rem',
                    background: 'linear-gradient(135deg, #c8922a, #e8a830)',
                    color: '#0a1628',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 800,
                    fontSize: '1.1rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    borderRadius: 6,
                    display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                  }}
                >
                  Request a Free Quote <ArrowRight size={20} />
                </motion.button>
              </Link>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
