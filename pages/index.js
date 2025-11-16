// pages/index.js
import Layout from '../components/Layout';

export default function Home() {
  return (
    <Layout
      title="Better"
      subtitle="Legal & help pages for the Better app – privacy, safety, and account controls in one place."
    >
      <section>
        <h2>What is Better?</h2>
        <p>
          Better is a personal journaling and reflection companion with a small
          community layer. You can capture memories, reflect on how you feel,
          and optionally connect with a small circle of people in a kinder,
          slower way than a typical social network.
        </p>
        <p>
          This site hosts the legal and safety information required by Google
          Play, and gives you a clear way to request deletion of your Better
          account.
        </p>
      </section>

      <section>
        <h2>Quick links</h2>
        <ul>
          <li>
            <a href="/privacy-policy">Privacy policy</a> – how we handle your
            data.
          </li>
          <li>
            <a href="/safety-and-community">Safety &amp; community guidelines</a>{' '}
            – what is and is not okay on Better.
          </li>
          <li>
            <a href="/account-deletion">Account deletion request form</a> – ask
            us to delete your account and data.
          </li>
        </ul>
      </section>

      <section>
        <h2>Support</h2>
        <p>
          If you are stuck, confused, or just want to talk to a human, email us
          at{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
          . We usually respond within a few working days.
        </p>
      </section>
    </Layout>
  );
}
