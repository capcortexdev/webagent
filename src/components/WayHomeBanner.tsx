export default function WayHomeBanner() {
  return (
    <section className="promo-card-section" id="way-home-event">
      <div className="container">
        <div className="promo-card">
          <div className="promo-card__media">
            <img src="/images/the-way-home.png" alt="The Way Home Sales Event" />
          </div>
          <div className="promo-card__body">
            <h2 className="promo-card__title">The Way Home Sales Event</h2>
            <p className="promo-card__copy">
              Whether you’re buying your first home, making room for what’s next or simply ready for a change,
              Brookfield Residential is here to help you find your way!
            </p>
            <div className="promo-card__actions">
              <a href="#where-we-build" className="btn btn--dark btn--md">
                Explore Promotions
              </a>
            </div>
            <p className="promo-card__fineprint">*Limited time offer. Terms and conditions apply.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
