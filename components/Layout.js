// components/Layout.js
import Link from 'next/link';

export default function Layout({ title, subtitle, children }) {
  const pageTitle = title ? `${title} · Better` : 'Better';

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">Better</span>
          </Link>
          <nav className="nav-links">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/safety-and-community">Safety & community</Link>
            <Link href="/account-deletion">Delete account</Link>
          </nav>
        </div>
      </header>

      <main className="site-main">
        <div className="page-hero">
          <h1>{pageTitle}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
        <div className="page-body">{children}</div>
      </main>

      <footer className="site-footer">
        <p>
          Better · A kinder journaling & community companion.
        </p>
        <p>
          Need help? Email{' '}
          <a href="mailto:better@onkaryaglewad.in">
            better@onkaryaglewad.in
          </a>
        </p>
      </footer>
    </div>
  );
}
