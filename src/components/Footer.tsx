export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__col">
            <h6>Why Brookfield</h6>
            <ul>
              <li><a href="#difference">Brookfield Difference</a></li>
              <li><a href="#top">Empower</a></li>
              <li><a href="#top">myTime</a></li>
              <li><a href="#way-home-event">Promotions</a></li>
            </ul>
          </div>
          <div className="site-footer__col">
            <h6>Company</h6>
            <ul>
              <li><a href="#top">About</a></li>
              <li><a href="#top">Careers</a></li>
              <li><a href="#top">Contact</a></li>
              <li><a href="#top">Investors</a></li>
            </ul>
          </div>
          <div className="site-footer__col">
            <h6>News &amp; Blog</h6>
            <ul>
              <li><a href="#top">Life and Style</a></li>
              <li><a href="#top">Home Buyer Resources</a></li>
              <li><a href="#top">All Topics</a></li>
            </ul>
          </div>
          <div className="site-footer__col">
            <h6>Home Owners</h6>
            <ul>
              <li><a href="#top">My Brookfield</a></li>
            </ul>
          </div>
        </div>

        <hr className="site-footer__divider" />

        <div className="site-footer__utility">
          <nav className="site-footer__legal-links" aria-label="Legal links">
            <a href="#top">Sitemap</a>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top">Cookie Settings</a>
            <a href="#top" className="privacy-choices">
              <img src="/images/privacyoptions.svg" alt="" width="26" height="12" />
              <span>Your Privacy Choices</span>
            </a>
            <a href="#top">Accessibility</a>
          </nav>

          <a href="#top" className="site-footer__logo" aria-label="Brookfield Residential">
            <img src="/images/brookfieldlogo.svg" alt="Brookfield Residential" width="96" height="28" />
          </a>
        </div>

        <div className="site-footer__disclaimers">
          <p>
            © 2026 Brookfield Residential Properties ULC. All rights reserved. *Promotion is only for new sales contracts written from 8/27/26 to 12/31/26. Pricing is subject to change, and broker policies will be different in each state. Available on select quick move-in homesites only. This is not an offer to lend. Rates, payments, terms, savings and availability of programs are subject to change without notice and may not be combined with any other offer. Rates and payments change in later years. Not all applicants may qualify. Offers may not apply in all cases and depend on the buyer's specific purchase situation. Must use BRP Home Mortgage, LLC. See Terms and Conditions to view specific promotional rate, APR, and sample payment scenarios.
          </p>
        </div>
      </div>
    </footer>
  );
}
