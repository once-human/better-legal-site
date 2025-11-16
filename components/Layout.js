// components/Layout.js
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Layout({ title, subtitle, children }) {
  const router = useRouter();
  const base = router && router.basePath ? router.basePath : '';
  const pageTitle = title ? `${title} · Better` : 'Better';

  // build hrefs that include the basePath so links work on GitHub Pages
  const href = (path) => `${base}${path}`;

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="site-header-inner">
          <Link href={href('/') || '/'} className="brand">
            <span className="brand-mark">Better</span>
          </Link>
          <nav className="nav-links">
            <Link href={href('/privacy-policy')}>Privacy policy</Link>
            <Link href={href('/safety-and-community')}>Safety & community</Link>
            <Link href={href('/account-deletion')}>Delete account</Link>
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
