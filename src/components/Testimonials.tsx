export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-box">
          <svg className="testimonials-box__quote-svg" viewBox="0 0 251 160" fill="none" aria-hidden="true">
            <path
              d="M58 158H4V98C4 43 32 10 88 2L98 26C65 34 48 54 46 86H98V158H58ZM204 158H150V98C150 43 178 10 234 2L244 26C211 34 194 54 192 86H244V158H204Z"
              fill="#E2E4E8"
            />
          </svg>

          <div className="testimonials-box__left">
            <h3 className="section-heading">From Our Customers</h3>
            <p className="testimonials-box__firm">
              Avid Ratings is an independent, third-party customer experience research firm.
            </p>
            <hr className="testimonials-box__divider" />
            <p className="testimonials-box__count">1274 Customer Reviews</p>
            <div className="testimonials-box__rating">
              <span className="rating-score">4.5</span>
              <div className="rating-stars" aria-label="4.5 out of 5 stars">
                {[0, 1, 2, 3].map((i) => (
                  <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="#F5A623">
                    <polygon points="12,2 15,9 22,9.5 16.8,14.2 18.4,21.5 12,17.6 5.6,21.5 7.2,14.2 2,9.5 9,9" />
                  </svg>
                ))}
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <defs>
                    <linearGradient id="halfStarReact">
                      <stop offset="50%" stopColor="#F5A623" />
                      <stop offset="50%" stopColor="#D9E1EC" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="12,2 15,9 22,9.5 16.8,14.2 18.4,21.5 12,17.6 5.6,21.5 7.2,14.2 2,9.5 9,9"
                    fill="url(#halfStarReact)"
                  />
                </svg>
              </div>
            </div>
            <a
              href="https://www.avidratings.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--md btn--with-icon"
            >
              <span>Read all reviews</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>

          <div className="testimonials-box__right">
            <blockquote className="testimonial-card">
              <p className="testimonial-card__quote">
                “From start to finish the entire process of building our home was amazing. Everyone we worked with was
                knowledgeable, friendly, and responsive. We couldn't be happier with our new home and community!”
              </p>
              <footer className="testimonial-card__author">Homebuyer in the Barefoot Lakes Community</footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
