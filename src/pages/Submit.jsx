import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SECTIONS } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Submit() {
  const { addSubmission } = useApp();
  const [values, setValues] = useState({ title: '', section: '', description: '' });
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState('');
  const [drag, setDrag] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileRef = useRef(null);

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files?.[0];
    if (file) setFileName(file.name);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (values.title.trim().length < 5) next.title = 'Give your story a title of at least 5 characters.';
    if (!values.section) next.section = 'Choose the section your story belongs to.';
    if (values.description.trim().length < 20) next.description = 'Tell us a little more — at least 20 characters.';
    setErrors(next);
    if (Object.keys(next).length) { setSuccess(false); return; }
    addSubmission({ title: values.title.trim(), section: values.section });
    setValues({ title: '', section: '', description: '' });
    setFileName('');
    if (fileRef.current) fileRef.current.value = '';
    setSuccess(true);
  };

  const field = (name) => (errors[name] ? 'invalid' : undefined);

  return (
    <div className="wrap form-page">
      <Reveal>
        <p className="eyebrow">SUBMIT A STORY</p>
        <h1>Tell it like it <span className="grad-text">happened.</span></h1>
        <p className="muted">Fill this in and our editors take it from there. You'll see it appear under My submissions right away.</p>
      </Reveal>
      <Reveal delay={0.1}>
        <form noValidate onSubmit={onSubmit}>
          <label className={field('title')}>
            Story title
            <input
              name="title" type="text" placeholder="e.g. The night the library stayed open"
              autoComplete="off" value={values.title} onChange={set('title')}
            />
            <small className="err">{errors.title}</small>
          </label>
          <label className={field('section')}>
            Section
            <select name="section" value={values.section} onChange={set('section')}>
              <option value="">Choose a section…</option>
              {SECTIONS.map((s) => <option key={s.id}>{s.name}</option>)}
            </select>
            <small className="err">{errors.section}</small>
          </label>
          <label className={field('description')}>
            Your story
            <textarea
              name="description" rows="5"
              placeholder="What happened? Who was there? Why should the whole campus hear it?"
              value={values.description} onChange={set('description')}
            />
            <small className="err">{errors.description}</small>
          </label>
          <label>
            Attach audio, video or photos
            <span
              className={`file-drop${drag ? ' drag' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={onDrop}
            >
              <input
                ref={fileRef}
                name="file" type="file" accept="audio/*,video/*,image/*"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
              />
              <span>{fileName ? `📎 ${fileName}` : '📎 Click to choose a file — or drop it here'}</span>
            </span>
            <small className="err" />
          </label>
          <button className="btn btn-primary btn-block" type="submit">Send to the editors</button>
          {success && (
            <p className="form-success" role="status">
              ✅ Story received! It's now in review — find it under{' '}
              <Link className="text-link" to="/member">My submissions</Link>.
            </p>
          )}
        </form>
      </Reveal>
    </div>
  );
}
