export default function ContactBanner() {
  return (
    <section className="contact-banner">
      <div className="container">
        <div className="contact-banner__box">
          <div className="contact-banner__left">
            <div className="contact-banner__avatars">
              <img src="/images/jill_waash.png" alt="Brookfield Residential Home Advisor" width="80" height="80" />
              <img src="/images/vince-cuccaruse.jpg" alt="Brookfield Residential Home Advisor" width="80" height="80" />
            </div>
            <h6 className="contact-banner__eyebrow">Talk with us about finding your dream home</h6>
            <h3 className="section-heading contact-banner__title">Get in Touch</h3>
            <a href="#footer" className="btn btn--primary btn--lg">
              Contact Us
            </a>
          </div>

          <div className="contact-banner__right">
            <img src="/images/denver-colorado-showhome.jpeg" alt="Denver Colorado Showhome at twilight" />
          </div>
        </div>
      </div>
    </section>
  );
}
