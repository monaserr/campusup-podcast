import { AnimatePresence, motion } from 'framer-motion';
import { USERS, initials, sec } from '../data/data.js';
import { useApp } from '../context/AppContext.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Admin() {
  const { reviewQueue, adminCounts, approveReview, rejectReview } = useApp();
  const stats = [
    ['📥', reviewQueue.length, 'Awaiting review'],
    ['✅', adminCounts.published, 'Episodes published'],
    ['👥', adminCounts.members.toLocaleString(), 'Registered members'],
    ['▶️', adminCounts.plays.toLocaleString(), 'Total plays'],
  ];

  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">ADMIN</p>
        <h1>Editorial <span className="grad-text">control room</span></h1>
      </div>
      <div className="wrap stat-chips">
        {stats.map(([icon, n, label], i) => (
          <Reveal key={label} className="stat-chip" delay={i * 0.06}>
            <span className="stat-icon">{icon}</span>
            <strong>{n}</strong>
            <span>{label}</span>
          </Reveal>
        ))}
      </div>
      <div className="wrap">
        <h2 className="block-title">Review queue</h2>
        <div className="submission-list">
          <AnimatePresence initial={false}>
            {reviewQueue.map((r, i) => (
              <motion.div
                key={`${r.title}-${r.author}`}
                className="sub-item"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 60 }}
                transition={{ duration: 0.35 }}
              >
                <div>
                  <strong>{r.title}</strong>
                  <small>by {r.author} · {r.section} · {r.date}</small>
                </div>
                <span className="status status-review">In review</span>
                <span className="review-actions">
                  <button type="button" className="btn-approve" onClick={() => approveReview(i)}>Approve</button>
                  <button type="button" className="btn-reject" onClick={() => rejectReview(i)}>Reject</button>
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {reviewQueue.length === 0 && (
          <p className="empty">🎉 Queue cleared — every story has been reviewed.</p>
        )}
      </div>
      <div className="wrap">
        <h2 className="block-title">Members</h2>
        <div className="table-wrap">
          <table className="users-table">
            <thead>
              <tr><th>Member</th><th>Section</th><th>Submissions</th><th>Role</th><th>Status</th></tr>
            </thead>
            <tbody>
              {USERS.map(([name, section, n, role, status]) => (
                <tr key={name}>
                  <td>
                    <span className="user-cell">
                      <span className={`mini-avatar ${sec(section.toLowerCase())?.cover || 'cover-tech'}`}>
                        {initials(name)}
                      </span>
                      {name}
                    </span>
                  </td>
                  <td>{section}</td>
                  <td>{n}</td>
                  <td>{role}</td>
                  <td>
                    <span className={`status ${status === 'Active' ? 'status-published' : 'status-review'}`}>{status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
