import { DIFFERENCE_ITEMS } from "../data/homeData";

export default function DifferenceSection() {
  return (
    <section className="difference" id="difference">
      <div className="container">
        <h3 className="section-heading section-heading--center">
          The Brookfield Residential Difference
        </h3>

        <div className="difference__grid">
          {DIFFERENCE_ITEMS.map((item) => (
            <article key={item.title} className="difference__card">
              <div className="difference__icon">
                <img src={item.icon} alt="" width="48" height="48" />
              </div>
              <h4 className="difference__title">{item.title}</h4>
              <p className="difference__text">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="difference__cta">
          <a href="#where-we-build" className="btn btn--primary btn--lg">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
