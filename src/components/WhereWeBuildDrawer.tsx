import { useState } from "react";
import { WHERE_WE_BUILD_CANADA, WHERE_WE_BUILD_US } from "../data/homeData";

interface WhereWeBuildDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WhereWeBuildDrawer({ isOpen, onClose }: WhereWeBuildDrawerProps) {
  const [countryTab, setCountryTab] = useState<"us" | "ca">("us");
  const groups = countryTab === "us" ? WHERE_WE_BUILD_US : WHERE_WE_BUILD_CANADA;

  return (
    <aside
      className={`drawer drawer--wide ${isOpen ? "is-open" : ""}`}
      aria-hidden={!isOpen}
      aria-label="Where We Build"
    >
      <div className="drawer__head">
        <div>
          <h3 className="drawer__main-title">Where We Build</h3>
          <p className="drawer__subtitle">Find Your New Dream Home with Us</p>
        </div>
        <button type="button" className="drawer__close" onClick={onClose} aria-label="Close drawer">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="drawer__tabs" role="tablist">
        <button
          type="button"
          className={`drawer__tab ${countryTab === "us" ? "is-active" : ""}`}
          onClick={() => setCountryTab("us")}
          role="tab"
          aria-selected={countryTab === "us"}
        >
          <img src="/images/united-states.svg" alt="" width="20" height="20" />
          <span>United States</span>
        </button>
        <button
          type="button"
          className={`drawer__tab ${countryTab === "ca" ? "is-active" : ""}`}
          onClick={() => setCountryTab("ca")}
          role="tab"
          aria-selected={countryTab === "ca"}
        >
          <img src="/images/canada.svg" alt="" width="20" height="20" />
          <span>Canada</span>
        </button>
      </div>

      <div className="drawer__body">
        <div className="drawer__tab-panel">
          {groups.map((group) => (
            <div key={group.state} className="drawer__state-group">
              <h5>{group.state}</h5>
              <div className="drawer__cards">
                {group.counties.map((county) => (
                  <a
                    key={county.name}
                    href="#where-we-build"
                    className="drawer-county-card"
                    onClick={onClose}
                  >
                    <img src={county.img} alt={county.name} className="drawer-county-card__img" />
                    <div className="drawer-county-card__meta">
                      <strong>{county.name}</strong>
                      <span>{county.city}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
