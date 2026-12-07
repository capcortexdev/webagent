import { useState } from "react";

interface MapRegion {
  name: string;
  count: string;
  d: string;
}

interface InteractiveMapProps {
  onOpenWhereWeBuild: () => void;
}

const MAP_REGIONS: MapRegion[] = [
  { name: "Edmonton, Alberta", count: "12 Communities", d: "M270,130 L335,140 L335,192 L268,186 Z" },
  { name: "Calgary, Alberta", count: "15 Communities", d: "M268,186 L335,192 L340,255 L268,245 Z" },
  { name: "Greater Toronto Area, Ontario", count: "9 Communities", d: "M465,165 L625,180 L635,235 L685,274 L645,296 L566,272 L498,255 Z" },
  { name: "Northern California", count: "8 Communities", d: "M158,342 L210,348 L204,414 L152,404 Z" },
  { name: "Southern California", count: "14 Communities", d: "M152,404 L204,414 L236,456 L220,492 L176,482 Z" },
  { name: "Arizona", count: "7 Communities", d: "M258,424 L326,430 L322,502 L250,494 Z" },
  { name: "Colorado", count: "10 Communities", d: "M332,366 L422,370 L422,424 L330,420 Z" },
  { name: "Texas", count: "14 Communities", d: "M398,480 L432,482 L456,512 L530,515 L538,565 L488,608 L442,576 L392,538 Z" },
  { name: "Maryland", count: "5 Communities", d: "M736,374 L782,370 L786,392 L738,396 Z" },
  { name: "Delaware", count: "3 Communities", d: "M782,368 L798,366 L802,394 L786,394 Z" },
  { name: "Virginia", count: "6 Communities", d: "M716,396 L786,394 L792,430 L702,434 Z" },
  { name: "North Carolina", count: "5 Communities", d: "M682,434 L792,430 L784,466 L676,466 Z" },
  { name: "South Carolina", count: "3 Communities", d: "M694,466 L768,466 L746,502 L704,496 Z" },
];

export default function InteractiveMap({ onOpenWhereWeBuild }: InteractiveMapProps) {
  const [hovered, setHovered] = useState<MapRegion | null>(null);

  return (
    <section className="map-section" id="locations-map">
      <div className="container">
        <div className="map-section__header">
          <h3 className="section-heading section-heading--center">
            Find Us in Top Locations Across North America
          </h3>
          <p className="map-section__sub">Choose a Location to Explore Our Communities</p>
        </div>

        <div className="map-wrapper">
          {hovered && (
            <div className="map-tooltip">
              <strong>{hovered.name}</strong>
              <span>{hovered.count} — Click to view</span>
            </div>
          )}

          <svg
            className="na-map"
            viewBox="0 0 1100 620"
            role="img"
            aria-label="Interactive North America Map of Brookfield Residential Locations"
          >
            <g className="map-inactive">
              <path d="M165,165 L235,120 L275,130 L270,225 L205,235 L165,205 Z" />
              <path d="M335,155 L395,155 L400,255 L340,255 Z" />
              <path d="M395,155 L465,155 L485,220 L460,265 L400,255 Z" />
              <path d="M625,130 L740,120 L790,185 L715,245 L635,235 L625,180 Z" />
              <path d="M760,195 L830,185 L845,235 L780,255 Z" />
              <path d="M180,238 L265,245 L260,295 L175,285 Z" />
              <path d="M168,285 L260,295 L252,352 L158,342 Z" />
              <path d="M265,245 L335,255 L328,325 L260,320 Z" />
              <path d="M335,255 L435,258 L432,315 L332,312 Z" />
              <path d="M210,348 L272,354 L258,438 L200,405 Z" />
              <path d="M272,354 L334,360 L328,430 L264,424 Z" />
              <path d="M332,312 L422,316 L418,370 L330,364 Z" />
              <path d="M326,430 L404,434 L398,510 L322,502 Z" />
              <path d="M422,258 L496,260 L498,312 L422,312 Z" />
              <path d="M422,312 L500,314 L502,366 L420,366 Z" />
              <path d="M418,366 L508,368 L512,418 L416,416 Z" />
              <path d="M426,418 L520,420 L522,468 L424,466 Z" />
              <path d="M432,468 L528,470 L530,515 L456,512 L432,492 Z" />
              <path d="M498,260 L566,272 L560,335 L498,332 Z" />
              <path d="M502,332 L572,336 L568,388 L502,386 Z" />
              <path d="M512,388 L586,390 L592,452 L520,452 Z" />
              <path d="M526,452 L592,454 L586,510 L528,510 Z" />
              <path d="M532,510 L590,512 L608,568 L538,565 Z" />
              <path d="M566,282 L616,292 L614,344 L568,342 Z" />
              <path d="M572,344 L618,346 L618,414 L578,414 Z" />
              <path d="M622,286 L674,302 L670,352 L624,352 Z" />
              <path d="M618,352 L658,352 L656,412 L618,412 Z" />
              <path d="M658,350 L706,346 L706,404 L658,408 Z" />
              <path d="M598,414 L674,406 L674,444 L592,448 Z" />
              <path d="M592,448 L682,444 L676,478 L588,480 Z" />
              <path d="M588,480 L630,480 L626,544 L582,542 Z" />
              <path d="M630,480 L674,478 L676,544 L630,544 Z" />
              <path d="M674,478 L732,474 L742,534 L682,536 Z" />
              <path d="M694,536 L754,534 L778,604 L746,608 L718,562 Z" />
              <path d="M706,330 L788,318 L792,364 L706,374 Z" />
              <path d="M726,284 L806,274 L812,320 L732,328 Z" />
              <path d="M700,374 L736,372 L732,418 L694,418 Z" />
              <path d="M810,256 L866,222 L878,258 L822,296 Z" />
            </g>

            <g className="map-active">
              {MAP_REGIONS.map((reg) => (
                <a
                  key={reg.name}
                  href="#where-we-build"
                  className="map-region"
                  onMouseEnter={() => setHovered(reg)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <path d={reg.d} />
                </a>
              ))}
            </g>

            <g className="map-labels">
              <text x="298" y="168">Edmonton</text>
              <text x="302" y="222">Calgary</text>
              <text x="642" y="268">Toronto / GTA</text>
              <text x="178" y="382">N. CA</text>
              <text x="195" y="460">S. CA</text>
              <text x="288" y="468">AZ</text>
              <text x="376" y="400">CO</text>
              <text x="474" y="550">TX</text>
              <text x="760" y="386" className="label-sm">MD</text>
              <text x="792" y="384" className="label-sm">DE</text>
              <text x="752" y="418">VA</text>
              <text x="738" y="452">NC</text>
              <text x="728" y="486" className="label-sm">SC</text>
            </g>
          </svg>

          <div className="map-mobile-cta">
            <button type="button" className="btn btn--dark btn--md" onClick={onOpenWhereWeBuild}>
              Explore the Map
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
