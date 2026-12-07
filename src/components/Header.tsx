import type { FormEvent } from "react";

interface HeaderProps {
  isScrolled: boolean;
  isAiOpen: boolean;
  onOpenWhereWeBuild: () => void;
  onOpenMenu: () => void;
  onOpenAiAgent: () => void;
}

export default function Header({
  isScrolled,
  isAiOpen,
  onOpenWhereWeBuild,
  onOpenMenu,
  onOpenAiAgent,
}: HeaderProps) {
  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    document.getElementById("where-we-build")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="site-header__inner">
        <a href="#top" className="site-header__logo" aria-label="Brookfield Residential Home">
          <img
            src="/images/brookfieldwhitelogo.svg"
            alt="Brookfield Residential"
            className="logo-white"
            width="105"
            height="30"
          />
          <img
            src="/images/brookfieldlogo.svg"
            alt="Brookfield Residential"
            className="logo-navy"
            width="105"
            height="28"
          />
        </a>

        <form className="header-search" onSubmit={handleSearchSubmit} role="search" aria-label="Find your home">
          <span className="header-search__pin" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
          </span>
          <input
            type="text"
            className="header-search__input"
            placeholder="Find Your Home"
            aria-label="Find Your Home"
          />
          <button type="submit" className="header-search__btn" aria-label="Search homes">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>

        <nav className="site-header__nav" aria-label="Primary Navigation">
          <a href="#difference" className="site-header__link">
            Brookfield Difference
          </a>
          <button
            type="button"
            className="site-header__link site-header__link--btn"
            onClick={onOpenWhereWeBuild}
          >
            Where we build
          </button>
          <span className="site-header__divider" aria-hidden="true"></span>
          <button
            type="button"
            className="site-header__menu-btn"
            onClick={onOpenMenu}
            aria-label="open menu"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <button
            type="button"
            className={`site-header__ai-btn ${isAiOpen ? "is-active" : ""}`}
            onClick={onOpenAiAgent}
            aria-label={isAiOpen ? "Close AI Agent" : "Open AI Agent"}
            aria-expanded={isAiOpen}
          >
            <img src="/images/Ai_Agent.png" alt="AI Agent" width="28" height="28" />
          </button>
        </nav>
      </div>
    </header>
  );
}
