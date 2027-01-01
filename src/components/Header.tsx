import ThemeToggle from "./ThemeToggle";

function SiteName() {
  return (
    <div className="site-name">
      Product + Design <span>by Justin Barr Young</span>
    </div>
  );
}

export default function Header({ variant }: { variant?: "portfolio" }) {
  if (variant === "portfolio") {
    return (
      <header className="portfolio">
        <section className="navigation">
          <SiteName />
          <div className="nav-buttons">
            <ThemeToggle />
            <a
              className="nav-button resume-link"
              href="https://docs.google.com/document/d/1GYAtmDI-ciMgXkVksxFhqL3De6NcDGubUkDek7IPXjY/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resumé <span className="resume-arrow">&rarr;</span>
            </a>
          </div>
        </section>
      </header>
    );
  }

  return (
    <header className="site-header">
      <div className="site-header--inner">
        <SiteName />
        <ThemeToggle />
        <nav className="site-nav" aria-label="Main">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a
            href="mailto:justin@jbarr.co?subject=Project%20for%20Justin"
            className="site-nav--contact"
          >
            Email me
          </a>
        </nav>
      </div>
    </header>
  );
}
