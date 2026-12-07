interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuDrawer({ isOpen, onClose }: MenuDrawerProps) {
  return (
    <aside
      className={`drawer drawer--menu ${isOpen ? "is-open" : ""}`}
      aria-hidden={!isOpen}
      aria-label="Site Menu"
    >
      <div className="drawer__head">
        <img src="/images/brookfieldlogo.svg" alt="Brookfield Residential" width="110" height="30" />
        <button type="button" className="drawer__close" onClick={onClose} aria-label="Close menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="drawer__body">
        <div className="menu-drawer__section">
          <h6 className="menu-drawer__heading">The Future of Home</h6>
          <div className="menu-drawer__feature-grid">
            <a href="#difference" className="menu-feature-card" onClick={onClose}>
              <strong>Empower</strong>
              <span>Smart, connected &amp; sustainable living</span>
            </a>
            <a href="#difference" className="menu-feature-card" onClick={onClose}>
              <strong>myTime</strong>
              <span>Tour model homes on your schedule</span>
            </a>
          </div>
        </div>

        <div className="menu-drawer__section">
          <h6 className="menu-drawer__heading">Company</h6>
          <ul className="menu-drawer__list">
            <li><a href="#difference" onClick={onClose}>Brookfield Difference</a></li>
            <li><a href="#top" onClick={onClose}>About</a></li>
            <li><a href="#top" onClick={onClose}>Careers</a></li>
            <li><a href="#footer" onClick={onClose}>Contact</a></li>
            <li><a href="#top" onClick={onClose}>Investors</a></li>
          </ul>
        </div>

        <div className="menu-drawer__section">
          <h6 className="menu-drawer__heading">News &amp; Blog</h6>
          <ul className="menu-drawer__list">
            <li><a href="#top" onClick={onClose}>Life and Style</a></li>
            <li><a href="#top" onClick={onClose}>Home Buyer Resources</a></li>
            <li><a href="#top" onClick={onClose}>All Topics</a></li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
