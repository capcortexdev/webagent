import { useState } from "react";
import { BLOG_POSTS } from "../data/homeData";

export default function BlogCarousel() {
  const [page, setPage] = useState<number>(0);

  return (
    <section className="blog-section">
      <div className="container">
        <h3 className="section-heading blog-section__heading">
          From the Blog: Homebuyer Resources
        </h3>

        <div className="blog-carousel">
          <div className="blog-carousel__viewport">
            <div
              className="blog-carousel__track"
              style={{ transform: `translateX(-${page * 100}%)` }}
            >
              {BLOG_POSTS.map((post) => (
                <article key={post.title} className="blog-card">
                  <a href="#top" className="blog-card__link">
                    <div className="blog-card__img-wrap">
                      <img src={post.img} alt={post.alt} />
                    </div>
                    <span className="blog-card__badge">Homebuyer Resources</span>
                    <h5 className="blog-card__title">{post.title}</h5>
                  </a>
                </article>
              ))}
            </div>
          </div>

          <div className="blog-carousel__controls">
            <div className="blog-dots" role="tablist" aria-label="Blog pages">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`blog-dot ${page === idx ? "is-active" : ""}`}
                  onClick={() => setPage(idx)}
                  aria-label={`Go to page ${idx + 1}`}
                ></button>
              ))}
            </div>
          </div>

          <div className="blog-section__cta">
            <a href="#top" className="btn btn--outline btn--lg">
              Explore All Resources
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
