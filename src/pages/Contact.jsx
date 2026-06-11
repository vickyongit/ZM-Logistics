import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const PLANE_URL =
  'https://res.cloudinary.com/dsftahbrn/image/upload/q_auto/f_auto/v1781155472/Gemini_Generated_Image_1qwibh1qwibh1qwi-Photoroom_aju4sb.png';

const OFFICES = [
  { city: 'Houston', country: 'TX — Headquarters', address: '1234 Port Boulevard, Suite 500', phone: '+1 (713) 555-0100' },
  { city: 'Los Angeles', country: 'CA', address: '456 Harbor Way, Unit 12', phone: '+1 (310) 555-0188' },
  { city: 'Miami', country: 'FL', address: '789 Trade Center Dr, Floor 3', phone: '+1 (305) 555-0142' },
  { city: 'New York', country: 'NY', address: '321 Commerce Ave, Suite 800', phone: '+1 (212) 555-0175' },
];

const SERVICES_LIST = ['Ocean Freight', 'Air Freight', 'Road Transport', 'Rail Freight', 'Customs Clearance', 'Warehousing', 'Other'];

function InputField({ label, type = 'text', name, value, onChange, placeholder, required }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <label style={{
        fontFamily: "'Barlow Condensed', sans-serif",
        fontSize: '0.75rem',
        letterSpacing: '0.2em',
        color: 'rgba(255,255,255,0.5)',
        textTransform: 'uppercase',
      }}>
        {label} {required && <span style={{ color: '#c8922a' }}>*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          padding: '0.85rem 1rem',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 6,
          color: '#fff',
          fontSize: '0.9rem',
          fontFamily: "'Inter', sans-serif",
          outline: 'none',
          transition: 'border-color 0.2s',
        }}
        onFocus={e => e.target.style.borderColor = 'rgba(200,146,42,0.6)'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
      />
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    service: '', cargo: '', message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    await new Promise(r => setTimeout(r, 1600));
    setStatus('success');
  };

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

        {/* Plane */}
        <motion.img
          src={PLANE_URL}
          alt=""
          aria-hidden
          initial={{ x: '-12vw', y: '1vh' }}
          animate={{ x: '112vw', y: '-2vh' }}
          transition={{ duration: 8, ease: 'linear', delay: 0.8, repeat: Infinity, repeatDelay: 18 }}
          style={{
            position: 'absolute', width: 95, top: '40%',
            pointerEvents: 'none', zIndex: 2,
            filter: 'drop-shadow(0 0 10px rgba(200,146,42,0.4))',
            opacity: 0.75,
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
            }}>Get in Touch</div>
            <h1 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              letterSpacing: '0.04em',
              lineHeight: 0.95,
              maxWidth: 640,
            }}>
              LET'S MOVE YOUR<br />
              <span style={{ color: '#c8922a' }}>CARGO TOGETHER</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section style={{ padding: '3rem 0 6rem' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '4rem',
            alignItems: 'start',
          }}>

            {/* Form */}
            <div>
              <ScrollReveal direction="right">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        padding: '3rem 2rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(200,146,42,0.3)',
                        borderRadius: 12,
                        textAlign: 'center',
                      }}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      >
                        <CheckCircle size={64} style={{ color: '#c8922a', margin: '0 auto 1.5rem' }} />
                      </motion.div>
                      <h3 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '2.5rem',
                        letterSpacing: '0.05em',
                        marginBottom: '0.8rem',
                      }}>
                        MESSAGE <span style={{ color: '#c8922a' }}>RECEIVED</span>
                      </h3>
                      <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, fontSize: '0.9rem' }}>
                        Thank you for reaching out. A ZM logistics specialist will contact you
                        within 24 hours with a tailored solution.
                      </p>
                      <button
                        onClick={() => { setStatus('idle'); setForm({ name: '', company: '', email: '', phone: '', service: '', cargo: '', message: '' }); }}
                        style={{
                          marginTop: '1.5rem',
                          color: '#c8922a',
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontWeight: 600,
                          fontSize: '0.85rem',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                        }}
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      style={{
                        padding: '2.5rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 12,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.2rem',
                      }}
                    >
                      <div>
                        <h2 style={{
                          fontFamily: "'Bebas Neue', sans-serif",
                          fontSize: '2rem',
                          letterSpacing: '0.05em',
                          marginBottom: '0.3rem',
                        }}>
                          GET A <span style={{ color: '#c8922a' }}>FREE QUOTE</span>
                        </h2>
                        <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)' }}>
                          Response within 24 hours · No obligation
                        </p>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <InputField label="Full Name" name="name" value={form.name} onChange={handleChange} placeholder="John Smith" required />
                        <InputField label="Company" name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp" />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <InputField label="Email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@company.com" required />
                        <InputField label="Phone" type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                      </div>

                      {/* Service select */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <label style={{
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontSize: '0.75rem',
                          letterSpacing: '0.2em',
                          color: 'rgba(255,255,255,0.5)',
                          textTransform: 'uppercase',
                        }}>
                          Service Needed <span style={{ color: '#c8922a' }}>*</span>
                        </label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          required
                          style={{
                            padding: '0.85rem 1rem',
                            background: 'rgba(13,31,60,0.95)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: 6,
                            color: form.service ? '#fff' : 'rgba(255,255,255,0.35)',
                            fontSize: '0.9rem',
                            fontFamily: "'Inter', sans-serif",
                            outline: 'none',
                          }}
                          onFocus={e => e.target.style.borderColor = 'rgba(200,146,42,0.6)'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                        >
                          <option value="" disabled>Select a service...</option>
                          {SERVICES_LIST.map(s => (
                            <option key={s} value={s} style={{ background: '#0a1628' }}>{s}</option>
                          ))}
                        </select>
                      </div>

                      <InputField label="Cargo Description" name="cargo" value={form.cargo} onChange={handleChange} placeholder="e.g. Electronics, 2 x 40ft containers" />

                      {/* Textarea */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <label style={{
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontSize: '0.75rem',
                          letterSpacing: '0.2em',
                          color: 'rgba(255,255,255,0.5)',
                          textTransform: 'uppercase',
                        }}>Message</label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Origin, destination, timeline, special requirements..."
                          style={{
                            padding: '0.85rem 1rem',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: 6,
                            color: '#fff',
                            fontSize: '0.9rem',
                            fontFamily: "'Inter', sans-serif",
                            outline: 'none',
                            resize: 'vertical',
                            minHeight: 110,
                          }}
                          onFocus={e => e.target.style.borderColor = 'rgba(200,146,42,0.6)'}
                          onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'}
                        />
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, boxShadow: '0 0 28px rgba(200,146,42,0.45)' }}
                        whileTap={{ scale: 0.98 }}
                        disabled={status === 'sending'}
                        style={{
                          padding: '1rem',
                          background: status === 'sending'
                            ? 'rgba(200,146,42,0.5)'
                            : 'linear-gradient(135deg, #c8922a, #e8a830)',
                          color: '#0a1628',
                          fontFamily: "'Barlow Condensed', sans-serif",
                          fontWeight: 800,
                          fontSize: '1rem',
                          letterSpacing: '0.15em',
                          textTransform: 'uppercase',
                          borderRadius: 6,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                        }}
                      >
                        {status === 'sending' ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              style={{
                                width: 18, height: 18,
                                border: '2px solid rgba(10,22,40,0.3)',
                                borderTopColor: '#0a1628',
                                borderRadius: '50%',
                              }}
                            />
                            Sending...
                          </>
                        ) : (
                          <>Send Message <Send size={17} /></>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            </div>

            {/* Info panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Quick contact */}
              <ScrollReveal direction="left" delay={0.1}>
                <div style={{
                  padding: '2rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 10,
                }}>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    letterSpacing: '0.3em',
                    color: '#c8922a',
                    textTransform: 'uppercase',
                    marginBottom: '1.2rem',
                  }}>Direct Contact</h3>
                  {[
                    { Icon: Phone, label: 'Phone', value: '+1 (713) 555-0100' },
                    { Icon: Mail, label: 'Email', value: 'info@zmshipping.com' },
                    { Icon: Clock, label: 'Hours', value: 'Mon–Fri 8AM–6PM CT' },
                  ].map(({ Icon, label, value }) => (
                    <div key={label} style={{
                      display: 'flex', gap: '1rem', alignItems: 'flex-start',
                      marginBottom: '1rem',
                    }}>
                      <div style={{
                        width: 36, height: 36,
                        background: 'rgba(200,146,42,0.1)',
                        border: '1px solid rgba(200,146,42,0.2)',
                        borderRadius: 7,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <Icon size={16} style={{ color: '#c8922a' }} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>{label}</div>
                        <div style={{ fontSize: '0.88rem', color: '#fff' }}>{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Offices */}
              <ScrollReveal direction="left" delay={0.2}>
                <div>
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    letterSpacing: '0.3em',
                    color: '#c8922a',
                    textTransform: 'uppercase',
                    marginBottom: '1.2rem',
                  }}>Our Offices</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {OFFICES.map(({ city, country, address, phone }) => (
                      <motion.div
                        key={city}
                        whileHover={{ x: 4 }}
                        style={{
                          padding: '1.2rem',
                          background: 'rgba(255,255,255,0.03)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          borderRadius: 8,
                          display: 'flex', gap: '0.8rem', alignItems: 'flex-start',
                        }}
                      >
                        <MapPin size={16} style={{ color: '#c8922a', flexShrink: 0, marginTop: 2 }} />
                        <div>
                          <div style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontWeight: 700,
                            fontSize: '1rem',
                            letterSpacing: '0.04em',
                          }}>
                            {city} <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 400, fontSize: '0.85rem' }}>{country}</span>
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{address}</div>
                          <div style={{ fontSize: '0.78rem', color: 'rgba(200,146,42,0.7)', marginTop: 2 }}>{phone}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Emergency */}
              <ScrollReveal direction="left" delay={0.3}>
                <div style={{
                  padding: '1.5rem',
                  background: 'rgba(200,146,42,0.07)',
                  border: '1px solid rgba(200,146,42,0.25)',
                  borderRadius: 10,
                }}>
                  <div style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    letterSpacing: '0.15em',
                    color: '#c8922a',
                    textTransform: 'uppercase',
                    marginBottom: '0.4rem',
                  }}>24/7 Emergency Line</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.3rem' }}>+1 (888) 555-0199</div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)' }}>
                    For urgent shipments and time-critical cargo issues.
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
