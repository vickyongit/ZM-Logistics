import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Truck, Globe } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const PLANE_URL =
  'https://res.cloudinary.com/dsftahbrn/image/upload/q_auto/f_auto/v1781155472/Gemini_Generated_Image_1qwibh1qwibh1qwi-Photoroom_aju4sb.png';

const TIMELINE = [
  { year: '2006', title: 'Founded', desc: 'ZM Shipping established in Houston, TX with a focus on Gulf Coast freight.' },
  { year: '2009', title: 'Ocean Division', desc: 'Launched full ocean freight operations with key Asia-Pacific routes.' },
  { year: '2013', title: 'Air Cargo Launch', desc: 'Partnered with 30+ airlines to offer express air freight globally.' },
  { year: '2017', title: 'Digital Tracking', desc: 'Rolled out proprietary cargo tracking platform with real-time visibility.' },
  { year: '2021', title: '100+ Countries', desc: 'Expanded network to cover over 100 nations across 6 continents.' },
  { year: '2024', title: '150+ Countries', desc: 'Achieved milestone of 150 countries served, 50,000+ shipments annually.' },
];

const VALUES = [
  { icon: Award, title: 'Excellence', desc: 'Every shipment handled with the highest standards of care and professionalism.' },
  { icon: Users, title: 'Partnership', desc: 'We grow alongside our clients, building long-term relationships on mutual success.' },
  { icon: Truck, title: 'Reliability', desc: '99.2% on-time delivery, because your supply chain cannot afford surprises.' },
  { icon: Globe, title: 'Global Reach', desc: 'A worldwide network that opens doors to markets across every continent.' },
];

export default function About() {
  return (
    <div style={{ background: 'var(--navy)', paddingTop: '80px' }}>

      {/* ── HERO ── */}
      <section style={{
        position: 'relative',
        padding: '6rem 0 5rem',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(200,146,42,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200,146,42,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 60% 80% at 50% 0%, black 0%, transparent 100%)',
        }} />

        {/* Animated plane */}
        <motion.img
          src={PLANE_URL}
          alt=""
          aria-hidden
          initial={{ x: '-15vw', y: 0 }}
          animate={{ x: '115vw', y: '-3vh' }}
          transition={{ duration: 10, ease: 'linear', delay: 0.5, repeat: Infinity, repeatDelay: 15 }}
          style={{
            position: 'absolute',
            width: 90, top: '35%',
            pointerEvents: 'none',
            zIndex: 2,
            filter: 'drop-shadow(0 0 10px rgba(200,146,42,0.35))',
            opacity: 0.7,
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
            }}>Our Story</div>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 8vw, 6.5rem)',
              letterSpacing: '0.04em',
              lineHeight: 0.95,
              maxWidth: 700,
            }}>
              BUILT ON <span style={{ color: '#c8922a' }}>18 YEARS</span><br />
              OF MOVING WHAT MATTERS
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── MISSION / STORY ── */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '5rem',
            alignItems: 'start',
          }}>
            <ScrollReveal direction="right">
              <div>
                <h2 style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  letterSpacing: '0.04em',
                  marginBottom: '1.5rem',
                  lineHeight: 1,
                }}>
                  WHO WE <span style={{ color: '#c8922a' }}>ARE</span>
                </h2>
                <p style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.85,
                  marginBottom: '1.2rem',
                }}>
                  ZM Shipping & Logistics LLC is a Houston-based international freight forwarder
                  and logistics provider. Founded in 2006, we've grown from a regional carrier
                  into a global supply chain partner trusted by Fortune 500 companies and
                  growing businesses alike.
                </p>
                <p style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.85,
                  marginBottom: '1.2rem',
                }}>
                  Our team of 200+ logistics professionals operates across 12 offices worldwide,
                  managing everything from complex multi-modal shipments to time-critical
                  pharmaceutical deliveries.
                </p>
                <p style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.6)',
                  lineHeight: 1.85,
                }}>
                  We believe that great logistics is invisible — when done right, your
                  supply chain simply works, and your focus stays on your business.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                {[
                  { label: 'Ocean Freight Volume', value: 85 },
                  { label: 'Air Cargo On-Time Rate', value: 97 },
                  { label: 'Client Retention', value: 92 },
                  { label: 'Customer Satisfaction', value: 96 },
                ].map(({ label, value }, i) => (
                  <div key={label}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      marginBottom: '0.5rem',
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: '0.85rem',
                      letterSpacing: '0.05em',
                    }}>
                      <span>{label}</span>
                      <span style={{ color: '#c8922a' }}>{value}%</span>
                    </div>
                    <div style={{
                      height: 4,
                      background: 'rgba(255,255,255,0.08)',
                      borderRadius: 2,
                      overflow: 'hidden',
                    }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${value}%` }}
                        transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                        viewport={{ once: true }}
                        style={{
                          height: '100%',
                          background: 'linear-gradient(90deg, #c8922a, #e8a830)',
                          borderRadius: 2,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section style={{
        padding: '6rem 0',
        background: 'linear-gradient(180deg, transparent, rgba(13,31,60,0.7) 50%, transparent)',
      }}>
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
              }}>What Drives Us</div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
                letterSpacing: '0.05em',
              }}>
                OUR CORE <span style={{ color: '#c8922a' }}>VALUES</span>
              </h2>
            </div>
          </ScrollReveal>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}>
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <ScrollReveal key={title} delay={i * 0.1} direction="up">
                <motion.div
                  whileHover={{ y: -6, borderColor: 'rgba(200,146,42,0.4)' }}
                  style={{
                    padding: '2.2rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 10,
                    textAlign: 'center',
                    transition: 'border-color 0.3s',
                  }}
                >
                  <div style={{
                    width: 52, height: 52,
                    background: 'rgba(200,146,42,0.1)',
                    border: '1px solid rgba(200,146,42,0.2)',
                    borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 1.2rem',
                  }}>
                    <Icon size={22} style={{ color: '#c8922a' }} />
                  </div>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    letterSpacing: '0.06em',
                    marginBottom: '0.6rem',
                  }}>{title}</h3>
                  <p style={{
                    fontSize: '0.83rem',
                    color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.7,
                  }}>{desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ padding: '6rem 0' }}>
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
              }}>Our Journey</div>
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                letterSpacing: '0.05em',
              }}>
                THE ZM <span style={{ color: '#c8922a' }}>STORY</span>
              </h2>
            </div>
          </ScrollReveal>

          <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
            {/* Center line */}
            <div style={{
              position: 'absolute',
              left: '50%', top: 0, bottom: 0,
              width: 1,
              background: 'linear-gradient(180deg, transparent, rgba(200,146,42,0.4), rgba(200,146,42,0.4), transparent)',
              transform: 'translateX(-50%)',
            }} />

            {TIMELINE.map(({ year, title, desc }, i) => (
              <ScrollReveal key={year} delay={i * 0.1} direction={i % 2 === 0 ? 'right' : 'left'}>
                <div style={{
                  display: 'flex',
                  justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end',
                  marginBottom: '2.5rem',
                  paddingLeft: i % 2 === 0 ? 0 : '50%',
                  paddingRight: i % 2 === 0 ? '50%' : 0,
                  position: 'relative',
                }}>
                  {/* Dot */}
                  <div style={{
                    position: 'absolute',
                    left: '50%', top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 12, height: 12,
                    borderRadius: '50%',
                    background: '#c8922a',
                    boxShadow: '0 0 12px rgba(200,146,42,0.6)',
                    zIndex: 1,
                  }} />

                  <div style={{
                    padding: '1.5rem',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(200,146,42,0.2)',
                    borderRadius: 8,
                    maxWidth: 280,
                    marginLeft: i % 2 === 0 ? 0 : '1.5rem',
                    marginRight: i % 2 === 0 ? '1.5rem' : 0,
                  }}>
                    <div style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: '2rem',
                      color: '#c8922a',
                      lineHeight: 1,
                      marginBottom: '0.3rem',
                    }}>{year}</div>
                    <div style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 700,
                      fontSize: '1rem',
                      letterSpacing: '0.06em',
                      marginBottom: '0.4rem',
                    }}>{title}</div>
                    <p style={{
                      fontSize: '0.8rem',
                      color: 'rgba(255,255,255,0.5)',
                      lineHeight: 1.6,
                    }}>{desc}</p>
                  </div>
                </div>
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
              JOIN 2,000+ COMPANIES SHIPPING WITH <span style={{ color: '#c8922a' }}>ZM</span>
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '2rem',
              fontSize: '0.95rem',
            }}>
              Let's build a logistics solution tailored to your business.
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(200,146,42,0.4)' }}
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
                Start a Conversation <ArrowRight size={18} />
              </motion.button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
