import { CANADA_DIRECTORY, US_DIRECTORY_COLS } from "../data/homeData";

export default function WhereWeBuildDirectory() {
  return (
    <section className="directory" id="where-we-build">
      <div className="container">
        <h4 className="directory__heading">Where We Build</h4>

        <div className="directory__layout">
          <div className="directory__group directory__group--us">
            <div className="directory__country-head">
              <img src="/images/united-states.svg" alt="" width="24" height="24" />
              <span>New Homes in the United States</span>
            </div>

            <div className="directory__us-cols">
              {US_DIRECTORY_COLS.map((col, idx) => (
                <div key={idx} className="directory__col">
                  {col.map((group) => (
                    <div key={group.state} className="directory__state">
                      <h5>{group.state}</h5>
                      <ul>
                        {group.counties.map((county) => (
                          <li key={county}>
                            <a href="#top">{county}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="directory__group directory__group--ca">
            <div className="directory__country-head">
              <img src="/images/canada.svg" alt="" width="24" height="24" />
              <span>New Homes in Canada</span>
            </div>

            <div className="directory__col">
              {CANADA_DIRECTORY.map((group) => (
                <div key={group.state} className="directory__state">
                  <h5>{group.state}</h5>
                  <ul>
                    {group.counties.map((county) => (
                      <li key={county}>
                        <a href="#top">{county}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
