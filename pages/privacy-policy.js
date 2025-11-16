// pages/privacy-policy.js
import Layout from '../components/Layout';

export default function PrivacyPolicy() {
  return (
    <Layout
      title="Privacy policy"
      subtitle="Plain-language summary of how Better handles your data."
    >
      <section>
        <h2>1. Who we are</h2>
        <p>
          Better is a small independent app project built and maintained from
          Pune, India. You can contact us at{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
          .
        </p>
      </section>

      <section>
        <h2>2. What data we collect</h2>
        <h3>2.1 Account information</h3>
        <p>When you create an account, we may collect:</p>
        <ul>
          <li>Name or display name</li>
          <li>Email address</li>
          <li>Optional date of birth (if you choose to add it)</li>
          <li>
            Sign-in provider information (for example Google account details
            used for authentication)
          </li>
        </ul>

        <h3>2.2 In-app content</h3>
        <p>
          Most of what you create in Better (journal entries, audio, photos,
          memory wall content) is stored locally on your device. We do not back
          these personal memories up to our own cloud.
        </p>
        <p>
          For community features and private messages, we use Google Firebase
          (Firestore and Authentication) to store:
        </p>
        <ul>
          <li>
            Messages you send and receive (text and basic metadata like sender,
            recipient, and timestamps)
          </li>
          <li>
            Basic profile information needed to display your name and avatar to
            others
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How we use your data</h2>
        <ul>
          <li>To create and secure your account</li>
          <li>To show your name and avatar to other users you interact with</li>
          <li>To deliver messages between you and other users</li>
          <li>
            To keep the app running (for example, preventing abuse and spam)
          </li>
        </ul>
        <p>We do not sell your data. We do not run ad networks inside Better.</p>
      </section>

      <section>
        <h2>4. Legal basis</h2>
        <p>
          We process your data to provide the Better app to you, to keep the
          service secure, and to comply with platform requirements (for example,
          Google Play policies).
        </p>
      </section>

      <section>
        <h2>5. Data retention & deletion</h2>
        <p>
          You can request deletion of your account at any time using the{' '}
          <a href="/account-deletion">account deletion form</a>. Once we verify
          the request, we aim to delete your account and associated data within
          seven (7) working days.
        </p>
        <p>
          Some minimal logs or backups may remain for a short period for
          security, fraud prevention, or legal reasons, but they are not used to
          run the service.
        </p>
      </section>

      <section>
        <h2>6. Child safety</h2>
        <p>
          Better is not directed at children and is designed for people who are
          at least 16 years old (or the applicable age in your country).
        </p>
        <p>
          We do not knowingly collect personal data from children. If you
          believe a child is using Better, please contact us at{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
          {' '}and we will review and, if appropriate, delete the account.
        </p>
      </section>

      <section>
        <h2>7. Contact</h2>
        <p>
          For any privacy questions, contact:{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
        </p>
      </section>
    </Layout>
  );
}
