import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

type FormState = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormState>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.contact-anim', {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 78%', once: true },
      });
      gsap.from('.ed-form-box', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ed-form-box', start: 'top 82%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const web3Key = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
  const formspreeUrl = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();
  const isBackendConfigured = Boolean(web3Key || formspreeUrl);

  const buildMailtoHref = () => {
    const params = new URLSearchParams({
      subject: subject || `Portfolio inquiry from ${name || 'a visitor'}`,
      body: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return `mailto:${PROFILE.email}?${params.toString()}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill in all fields before sending.');
      return;
    }

    if (!isBackendConfigured) {
      setStatus('unconfigured');
      setFeedback(
        "Direct form delivery isn't enabled on this preview yet. Use the button below to open this pre-filled message in your email app."
      );
      return;
    }

    setStatus('submitting');
    try {
      const response = web3Key
        ? await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: web3Key,
              from_name: name.trim(),
              name: name.trim(),
              email: email.trim(),
              subject: `[Portfolio] ${subject.trim()}`,
              message: message.trim(),
            }),
          })
        : await fetch(formspreeUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              subject: subject.trim(),
              message: message.trim(),
            }),
          });

      if (!response.ok) throw new Error('Failed');

      setStatus('success');
      setFeedback('Message sent successfully. Thank you for reaching out.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Could not send right now. Please retry or use your email app below.');
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="ed-section ed-section--alt" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid-ed">
          <div>
            <span className="kicker contact-anim">(Contact)</span>
            <h2 id="contact-heading" className="contact-display contact-anim" style={{ marginTop: '0.85rem' }}>
              HAVE AN
              <br />
              IDEA? <span>LET&apos;S</span>
              <br />
              BUILD.
            </h2>

            <p className="contact-anim" style={{ marginTop: '1.25rem', maxWidth: '44ch', color: 'var(--muted-body)', fontSize: '0.96rem', lineHeight: 1.6 }}>
              Open to internships, collaborations, student projects, and thoughtful feedback.
            </p>

            <div className="contact-channels contact-anim">
              <div className="contact-line">
                <a href={`mailto:${PROFILE.email}`}>
                  <span className="contact-icon" aria-hidden="true">
                    <Mail size={16} color="var(--vermilion)" />
                  </span>
                  <span>{PROFILE.email}</span>
                </a>
                <button type="button" className="ed-btn ed-btn--outline contact-action-btn" onClick={handleCopy}>
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-line">
                <a href="./Abhy-Antu-Resume.pdf" target="_blank" rel="noopener noreferrer">
                  <span className="contact-icon" aria-hidden="true">
                    <FileText size={16} color="var(--vermilion)" />
                  </span>
                  <span>Abhy Antu — Resume (2026)</span>
                </a>
                <a href="./Abhy-Antu-Resume.pdf" download="Abhy-Antu-Resume.pdf" className="ed-btn ed-btn--outline contact-action-btn">
                  <Download size={13} />
                  <span>PDF</span>
                </a>
              </div>

              <div className="contact-line">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  <span className="contact-icon" aria-hidden="true">
                    <Github size={16} />
                  </span>
                  <span>github.com/abhyantu13-stack</span>
                </a>
                <ArrowUpRight size={16} className="contact-ext-arrow" aria-hidden="true" />
              </div>

              <div className="contact-line">
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <span className="contact-icon" aria-hidden="true">
                    <Linkedin size={16} />
                  </span>
                  <span>in/abhy-antu-ba563134b</span>
                </a>
                <ArrowUpRight size={16} className="contact-ext-arrow" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="ed-form-box">
            <form className="ed-form" onSubmit={handleSubmit} noValidate>
              <div className="ed-form-row">
                <div className="ed-field">
                  <label htmlFor="ed-name">Name</label>
                  <input
                    id="ed-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="ed-field">
                  <label htmlFor="ed-email">Email</label>
                  <input
                    id="ed-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="ed-field">
                <label htmlFor="ed-subject">Subject</label>
                <input
                  id="ed-subject"
                  type="text"
                  required
                  placeholder="Project idea or opportunity"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="ed-field">
                <label htmlFor="ed-message">Message</label>
                <textarea
                  id="ed-message"
                  rows={5}
                  required
                  placeholder="Tell me about what you'd like to build..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {status !== 'idle' && status !== 'submitting' && (
                <div
                  className={`ed-status${
                    status === 'success'
                      ? ' ed-status--ok'
                      : status === 'error'
                        ? ' ed-status--err'
                        : ''
                  }`}
                  role={status === 'error' ? 'alert' : 'status'}
                >
                  <span>{feedback}</span>
                  {(status === 'unconfigured' || status === 'error') && (
                    <a href={buildMailtoHref()} className="ed-btn ed-btn--ink" style={{ width: 'fit-content', padding: '0.5rem 0.9rem', fontSize: '0.7rem' }}>
                      <Mail size={14} />
                      <span>Open Email App</span>
                    </a>
                  )}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button type="submit" className="ed-btn ed-btn--ink" disabled={status === 'submitting'}>
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={15} className="spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
                <span className="kicker contact-form-note">
                  {isBackendConfigured ? 'Direct send active' : 'Opens your email app'}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
