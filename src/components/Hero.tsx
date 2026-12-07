import { useEffect, useRef, useState, type FormEvent } from "react";
import { SAMPLE_LOCATIONS } from "../data/homeData";

export default function Hero() {
  const [query, setQuery] = useState<string>("");
  const [showResults, setShowResults] = useState<boolean>(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const matches = SAMPLE_LOCATIONS.filter(
    (loc) =>
      loc.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      loc.meta.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) setQuery("California");
    setShowResults(true);
  };

  return (
    <section className="hero" aria-label="Find Your New Home">
      <img
        src="/images/orchard-hills-street-view.jpg"
        alt="Image of Vista in Summit Model Homes"
        className="hero__bg"
      />
      <div className="hero__scrim" aria-hidden="true"></div>

      <div className="hero__content">
        <h1 className="hero__title">Find Your New Home</h1>

        <form className="hero-search" ref={formRef} onSubmit={handleSubmit} role="search" aria-label="Search communities">
          <span className="hero-search__pin" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
          </span>
          <input
            type="text"
            className="hero-search__input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(Boolean(e.target.value.trim()));
            }}
            placeholder="Search for City, Community, or Floor Plan Name"
            aria-label="Search for City, Community, or Floor Plan Name"
            autoComplete="off"
          />
          <button type="submit" className="hero-search__btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          {showResults && query.trim() && (
            <div className="hero-search__results">
              {matches.length === 0 ? (
                <div className="hero-search__result-item">
                  No matching communities found <span>Try "California" or "Calgary"</span>
                </div>
              ) : (
                matches.slice(0, 5).map((m) => (
                  <a
                    key={m.name}
                    href="#where-we-build"
                    className="hero-search__result-item"
                    onClick={() => setShowResults(false)}
                  >
                    {m.name}
                    <span>{m.meta}</span>
                  </a>
                ))
              )}
            </div>
          )}
        </form>
      </div>

      <a href="#where-we-build" className="hero__caption">
        Vista in Summit at Orchard Hills, Irvine, California
      </a>
    </section>
  );
}
