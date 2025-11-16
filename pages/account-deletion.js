// pages/account-deletion.js
import { useState } from 'react';
import Layout from '../components/Layout';

export default function AccountDeletion() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    userId: '',
    phone: '',
    reason: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('');

    if (!form.name.trim() || !form.email.trim()) {
      setStatus('Please fill in your name and email so we can verify your request.');
      return;
    }

    setSubmitting(true);

    const lines = [
      'Account deletion request (Better app)',
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Better user ID (optional): ${form.userId || '-'}`,
      `Phone (optional): ${form.phone || '-'}`,
      '',
      'Reason for deleting:',
      form.reason || '-',
      '',
      'I confirm that I want my Better account and associated data to be deleted.',
    ];

    const body = encodeURIComponent(lines.join('\n'));
    const subject = encodeURIComponent('Account deletion request – Better');
    const mailto = `mailto:better@onkaryaglewad.in?subject=${subject}&body=${body}`;

    // Open email client
    if (typeof window !== 'undefined') {
      window.location.href = mailto;
    }

    setSubmitting(false);
    setStatus(
      'Your email app should have opened with the details pre-filled. If it did not, copy the information above and email better@onkaryaglewad.in.'
    );
  }

  return (
    <Layout
      title="Account deletion"
      subtitle="Use this page to request deletion of your Better account and associated data."
    >
      <section>
        <div className="callout">
          <strong>What happens when you request deletion?</strong>
          <p style={{ marginTop: 6 }}>
            Once we receive your request, we review it and aim to delete your
            account and associated data within seven (7) working days. Some
            minimal logs may remain for a short time for security and legal
            reasons.
          </p>
        </div>
      </section>

      <section>
        <h2>Request deletion</h2>
        <p>
          Fill in the form below. When you submit, we will open your email app
          with all details pre-filled so you can send the request to{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
          .
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label className="form-label">
                Full name <span>*</span>
              </label>
              <input
                className="form-input"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <div className="form-help">
                Used to match your request with your Better account.
              </div>
            </div>

            <div>
              <label className="form-label">
                Email used in Better <span>*</span>
              </label>
              <input
                className="form-input"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
              <div className="form-help">
                We will use this to verify the request and contact you if
                needed.
              </div>
            </div>

            <div>
              <label className="form-label">Better user ID (optional)</label>
              <input
                className="form-input"
                type="text"
                name="userId"
                value={form.userId}
                onChange={handleChange}
              />
              <div className="form-help">
                If you can find your internal user ID in the app, include it. If
                not, you can leave this blank.
              </div>
            </div>

            <div>
              <label className="form-label">Phone (optional)</label>
              <input
                className="form-input"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
              <div className="form-help">
                Only used if we need to clarify something about your request.
              </div>
            </div>

            <div className="form-grid-full">
              <label className="form-label">Reason for deleting (optional)</label>
              <textarea
                className="form-textarea"
                name="reason"
                rows={4}
                value={form.reason}
                onChange={handleChange}
                placeholder="Completely optional, but it helps us understand how to make Better less annoying."
              />
            </div>
          </div>

          <button
            type="submit"
            className="button-primary"
            disabled={submitting}
          >
            {submitting ? 'Preparing email…' : 'Request account deletion'}
          </button>
        </form>

        {status && <div className="status-message">{status}</div>}

        <p style={{ marginTop: 16, fontSize: 13 }}>
          If the button above does not work on your device, you can email us
          directly at{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>{' '}
          with your name, email, and a short note that you want your Better
          account deleted.
        </p>
      </section>
    </Layout>
  );
}
