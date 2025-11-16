// pages/safety-and-community.js
import Layout from '../components/Layout';

export default function SafetyAndCommunity() {
  return (
    <Layout
      title="Safety & community guidelines"
      subtitle="How we expect people to behave on Better, and how we try to keep things safe."
    >
      <section>
        <h2>1. Who Better is for</h2>
        <p>
          Better is designed for adults and older teens who want a slower,
          kinder space. It is not aimed at young children, and we ask anyone
          under 16 (or under the applicable age in your region) not to use the
          app.
        </p>
        <div className="callout">
          <strong>Important for parents and guardians:</strong> if you believe a
          child is using Better, email us at{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>{' '}
          and we will review and remove the account where appropriate.
        </div>
      </section>

      <section>
        <h2>2. Community rules</h2>
        <p>On Better, you agree not to:</p>
        <ul>
          <li>
            Harass, threaten, or bully other people, or encourage self-harm or
            violence.
          </li>
          <li>
            Share content that is hateful, extremely graphic, or sexually
            explicit.
          </li>
          <li>
            Impersonate someone else or misrepresent who you are.
          </li>
          <li>
            Spam, scam, or attempt to phish other users for money or data.
          </li>
        </ul>
        <p>
          We reserve the right to limit or close accounts that repeatedly break
          these rules.
        </p>
      </section>

      <section>
        <h2>3. User controls</h2>
        <p>Inside the app, we are rolling out tools such as:</p>
        <ul>
          <li>Blocking users so you no longer receive messages from them</li>
          <li>Restricting who can contact you</li>
        </ul>
        <p>
          If you feel unsafe or harassed, you can also email us directly with
          screenshots and details at{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
          .
        </p>
      </section>

      <section>
        <h2>4. Reporting issues</h2>
        <p>
          For now, the fastest way to report abuse, safety concerns, or bugs is
          to send us an email with:
        </p>
        <ul>
          <li>Your Better display name</li>
          <li>What happened (a short description)</li>
          <li>When it happened (approximate date and time)</li>
          <li>Any screenshots you are comfortable sharing</li>
        </ul>
        <p>
          Send reports to{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
          .
        </p>
      </section>
    </Layout>
  );
}
