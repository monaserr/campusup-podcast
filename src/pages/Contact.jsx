import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';

const SUBJECTS = ['Story idea', 'Join the media team', 'Correction', 'Partnership', 'Something else'];

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Enter a valid email address.';
    if (!values.subject) next.subject = 'Choose a subject.';
    if (values.message.trim().length < 10) next.message = 'Your message needs at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length) { setSuccess(false); return; }
    setValues({ name: '', email: '', subject: '', message: '' });
    setSuccess(true);
  };

  const field = (name) => (errors[name] ? 'invalid' : undefined);

  return (
    <div className="wrap contact-grid">
      <Reveal>
        <p className="eyebrow">CONTACT</p>
        <h1>Talk to the<br /><span className="grad-text">CampusUp team</span></h1>
        <p className="muted">
          Ideas, corrections, collaboration or a story you can't upload — write to us and a real student replies within two days.
        </p>
        <ul className="contact-info">
          <li><strong>Studio</strong><span>Student Media Centre, Building B, Room 204</span></li>
          <li><strong>Office hours</strong><span>Sunday–Thursday, 10:00–16:00</span></li>
          <li><strong>Editorial desk</strong><span>hello@campusup.university</span></li>
        </ul>
      </Reveal>
      <Reveal delay={0.1}>
        <form noValidate onSubmit={onSubmit}>
          <label className={field('name')}>
            Your name
            <input name="name" type="text" placeholder="Full name" autoComplete="name" value={values.name} onChange={set('name')} />
            <small className="err">{errors.name}</small>
          </label>
          <label className={field('email')}>
            Email
            <input name="email" type="email" placeholder="you@university.edu" autoComplete="email" value={values.email} onChange={set('email')} />
            <small className="err">{errors.email}</small>
          </label>
          <label className={field('subject')}>
            Subject
            <select name="subject" value={values.subject} onChange={set('subject')}>
              <option value="">Choose a subject…</option>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
            <small className="err">{errors.subject}</small>
          </label>
          <label className={field('message')}>
            Message
            <textarea name="message" rows="5" placeholder="How can we help?" value={values.message} onChange={set('message')} />
            <small className="err">{errors.message}</small>
          </label>
          <button className="btn btn-primary btn-block" type="submit">Send message</button>
          {success && (
            <p className="form-success" role="status">✅ Message sent — thanks! We'll reply to your inbox soon.</p>
          )}
        </form>
      </Reveal>
    </div>
  );
}
