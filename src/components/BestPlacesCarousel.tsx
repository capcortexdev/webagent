import { useEffect, useState } from "react";
import { BEST_PLACES_SLIDES } from "../data/homeData";

interface BestPlacesCarouselProps {
  onOpenWhereWeBuild: () => void;
}

export default function BestPlacesCarousel({ onOpenWhereWeBuild }: BestPlacesCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BEST_PLACES_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <section className="best-places">
      <div className="best-places__container">
        <div className="best-places__left">
          <h3 className="section-heading">The Best Places to Call Home</h3>
          <p className="best-places__desc">
            Explore our portfolio of homes and communities with a wide range of options across the United States and
            Canada
          </p>

          <div className="stats-row" aria-label="Communities and Cities statistics">
            <div className="stat-item">
              <div className="stat-item__num-wrap">
                <span className="stat-item__arc" aria-hidden="true"></span>
                <span className="stat-item__num">50+</span>
              </div>
              <span className="stat-item__label">Communities</span>
            </div>

            <span className="stats-row__in" aria-hidden="true">
              — in —
            </span>

            <div className="stat-item">
              <div className="stat-item__num-wrap">
                <span className="stat-item__arc" aria-hidden="true"></span>
                <span className="stat-item__num">40+</span>
              </div>
              <span className="stat-item__label">Cities</span>
            </div>
          </div>

          <button type="button" className="btn btn--primary btn--lg" onClick={onOpenWhereWeBuild}>
            Where We Build
          </button>
        </div>

        <div className="best-places__right">
          <div className="places-carousel" aria-roledescription="carousel" aria-label="Featured communities">
            <div className="places-carousel__track">
              {BEST_PLACES_SLIDES.map((slide, idx) => (
                <div
                  key={slide.title}
                  className={`places-carousel__slide ${idx === currentSlide ? "is-active" : ""}`}
                >
                  <img src={slide.img} alt={slide.title} />
                  <div className="places-carousel__overlay"></div>
                  <span className="places-carousel__label">{slide.title}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="places-carousel__toggle"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label="Play or pause carousel"
            >
              {isPlaying ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              )}
            </button>

            <div className="places-carousel__bars" role="tablist" aria-label="Slide controls">
              {BEST_PLACES_SLIDES.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`places-carousel__bar ${idx === currentSlide ? "is-active" : ""}`}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`View slide ${idx + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
