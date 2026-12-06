import Image from "next/image";
import Link from "next/link";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="arrow-icon"
    >
      <path d="M3.25 12.75 12.5 3.5M4 3.5h8.5V12" />
    </svg>
  );
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  const sectionLink = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className="site-header">
      <Link
        className="brand"
        href={home ? "#home" : "/"}
        aria-label="Renascent Rehab Center home"
      >
        <Image
          src="/renascent/logo.jpg"
          alt=""
          width={58}
          height={58}
          className="brand-mark"
          priority
        />
        <span className="brand-copy">
          <span className="brand-name">Renascent</span>
          <span className="brand-caption">Rehab Center</span>
        </span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link href={sectionLink("approach")}>Our approach</Link>
        <Link href={sectionLink("services")}>Services</Link>
        <Link href={sectionLink("center")}>Our center</Link>
      </nav>
      <Link className="header-link" href={sectionLink("contact")}>
        Find your next step <ArrowIcon />
      </Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link
        className="brand footer-brand"
        href="/"
        aria-label="Renascent Rehab Center home"
      >
        <Image
          src="/renascent/logo.jpg"
          alt=""
          width={50}
          height={50}
          className="brand-mark"
        />
        <span className="brand-copy">
          <span className="brand-name">Renascent</span>
          <span className="brand-caption">Rehab Center</span>
        </span>
      </Link>
      <p>Compassionate care. A new beginning.</p>
      <span className="footer-copyright">Renascent Rehab Center</span>
    </footer>
  );
}
