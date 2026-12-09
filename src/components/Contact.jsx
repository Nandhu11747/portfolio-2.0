import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { site } from '../data/content.js';
import Reveal, { SplitWords } from './Reveal.jsx';
import MagneticButton from './MagneticButton.jsx';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons.jsx';
import '../styles/contact.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.';
  return e;
}

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  { name: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
];

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | opening | done
  const [shake, setShake] = useState(0);

  const update = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };
  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length) {
      setShake((n) => n + 1);
      const first = fields.find((f) => found[f.name]);
      document.getElementById(`field-${first.name}`)?.focus();
      return;
    }

    // There is no backend: hand the message to the visitor's own email app instead.
    setStatus('opening');
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
    window.setTimeout(() => {
      window.location.href = href;
      setStatus('done');
    }, 700);
  };

  const reset = () => {
    setValues({ name: '', email: '', subject: '', message: '' });
    setTouched({});
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="section section--burgundy section--lap contact on-burgundy" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Reveal direction="none">
            <span className="label">Contact</span>
          </Reveal>
          <h2 id="contact-title" className="display contact__title">
            <SplitWords text="LET'S BUILD" className="contact__line" />
            <SplitWords text="SOMETHING" className="contact__line" delay={0.12} />
            <SplitWords text="together." className="contact__line" italicWords={['together']} delay={0.24} />
          </h2>
          <Reveal as="p" className="contact__lead" delay={0.2}>
            Have an interesting idea or project? I&apos;d love to hear about it.
          </Reveal>

          <Reveal className="contact__links" delay={0.3}>
            <a className="contact__mail" href={`mailto:${site.email}`}>
              <MailIcon size={18} />
              <span>{site.email}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="contact__socials">
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon size={20} />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={20} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal direction="up" delay={0.15} className="contact__formwrap">
          <motion.form
            className="form"
            onSubmit={onSubmit}
            noValidate
            key={shake}
            animate={shake ? { x: [0, -10, 10, -6, 6, 0] } : {}}
            transition={{ duration: 0.45 }}
            aria-describedby="form-note"
          >
            {fields.map((f) => {
              const id = `field-${f.name}`;
              const err = touched[f.name] && errors[f.name];
              const common = {
                id,
                name: f.name,
                value: values[f.name],
                onChange: (e) => update(f.name, e.target.value),
                onBlur: () => blur(f.name),
                'aria-invalid': err ? 'true' : 'false',
                'aria-describedby': err ? `${id}-error` : undefined,
                autoComplete: f.autoComplete,
                required: true,
                disabled: status !== 'idle',
              };
              return (
                <div key={f.name} className={`field${err ? ' has-error' : ''}`}>
                  <label htmlFor={id}>{f.label}</label>
                  <div className="field__control">
                    {f.type === 'textarea' ? (
                      <textarea rows={4} {...common} />
                    ) : (
                      <input type={f.type} {...common} />
                    )}
                    <span className="field__bar" aria-hidden="true" />
                  </div>
                  <AnimatePresence>
                    {err && (
                      <motion.p
                        id={`${id}-error`}
                        className="field__error"
                        role="alert"
                        initial={{ opacity: 0, y: -6, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        {errors[f.name]}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="form__footer">
              <MagneticButton
                className={`btn form__submit is-${status}`}
                type="submit"
                disabled={status !== 'idle'}
                strength={0.15}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={status}
                    className="form__label"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    {status === 'idle' && (<>Send message <ArrowUpRight size={16} aria-hidden="true" /></>)}
                    {status === 'opening' && (<><Loader2 size={16} className="spin" aria-hidden="true" /> Opening email…</>)}
                    {status === 'done' && (<><Check size={16} aria-hidden="true" /> Email app opened</>)}
                  </motion.span>
                </AnimatePresence>
              </MagneticButton>
              {status === 'done' && (
                <button type="button" className="form__reset" onClick={reset}>Start over</button>
              )}
            </div>

            <p id="form-note" className="form__note" aria-live="polite">
              {status === 'done'
                ? 'Your email app should now be open with the message ready. Nothing is sent until you press send there.'
                : 'This site has no server. Sending opens your email app with the message pre-filled.'}
            </p>
          </motion.form>
        </Reveal>
      </div>
    </section>
  );
}
