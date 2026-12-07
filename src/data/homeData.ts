export interface LocationItem {
  name: string;
  meta: string;
}

export interface SlideItem {
  title: string;
  img: string;
}

export interface DifferenceItem {
  icon: string;
  title: string;
  text: string;
}

export interface BlogPost {
  img: string;
  alt: string;
  title: string;
}

export interface StateDirectory {
  state: string;
  counties: string[];
}

export interface DrawerCounty {
  name: string;
  city: string;
  img: string;
}

export interface DrawerStateGroup {
  state: string;
  counties: DrawerCounty[];
}

export const SAMPLE_LOCATIONS: LocationItem[] = [
  { name: "Irvine, California", meta: "Vista in Summit at Orchard Hills" },
  { name: "Potomac Shores, Virginia", meta: "Prince William County" },
  { name: "Rockland Park, Calgary", meta: "Alberta, Canada" },
  { name: "Barefoot Lakes, Colorado", meta: "Weld County" },
  { name: "Wendell Falls, North Carolina", meta: "Wake County" },
  { name: "Easton Park, Austin", meta: "Travis County, Texas" },
  { name: "Heritage Shores, Delaware", meta: "Sussex County" },
  { name: "Maricopa County, Arizona", meta: "Phoenix Metro" },
];

export const BEST_PLACES_SLIDES: SlideItem[] = [
  { title: "Potomac Shores, Virginia", img: "/images/home-exterior-potomac-shores-virginia.jpg" },
  { title: "Rockland Park, Calgary", img: "/images/calgary-rockland-park-showhome.jpg" },
  { title: "RiverSound, Napa", img: "/images/streetscape-norcal-patina.jpg" },
  { title: "Barefoot Lakes, Colorado", img: "/images/kitchen-denver-solterra.jpg" },
  { title: "Wendell Falls, North Carolina", img: "/images/los-coyotes-kitchen-southern-california.jpg" },
  { title: "Easton Park, Austin", img: "/images/home-exterior-austin-kissing-tree.jpg" },
  { title: "Heritage Shores, Delaware", img: "/images/midhurst-living-area-toronto.jpg" },
];

export const DIFFERENCE_ITEMS: DifferenceItem[] = [
  {
    icon: "/images/buying-experience-icon.svg",
    title: "A Better Buying Experience",
    text: "Experience innovations that put you in control and a trusted team by your side",
  },
  {
    icon: "/images/smart-home-icon.svg",
    title: "Homes Built for the Future",
    text: "Energy-saving smart technology, sustainable construction, and customizable options to make a home uniquely yours",
  },
  {
    icon: "/images/communities-icon.svg",
    title: "Communities Made for Living",
    text: "Discover unique places to grow, state-of-the-art amenities, and thoughtfully chosen, desirable locations",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    img: "/images/couple-fishing-at-heritage-shores-in-bridgeville-de-800.jpg",
    alt: "Couple fishing at Heritage Shores in Bridgeville DE",
    title: "What to Look for in a 55+ Active Adult Community",
  },
  {
    img: "/images/brookfield-residential-team-member-assisting-home-shoppers-read-a-floor-plan-800.jpg",
    alt: "Brookfield Residential team member assisting home shoppers read a floor plan",
    title: "How to Read and Understand a Floor Plan",
  },
  {
    img: "/images/aerial-view-of-lake-and-pool-at-wendell-falls-by-brookfield-residential-in-wendell-nc-800.jpg",
    alt: "Aerial view of lake and pool at Wendell Falls in Wendell NC",
    title: "How Location Shapes the Homebuying Experience",
  },
  {
    img: "/images/home-exterior-potomac-shores-virginia.jpg",
    alt: "Smart home features in new construction",
    title: "Smart Home Technology Included in New Builds",
  },
  {
    img: "/images/orchard-hills-street-view.jpg",
    alt: "First-time homebuyer guide",
    title: "5 Steps to Prepare for Your First New Home Purchase",
  },
  {
    img: "/images/denver-colorado-showhome.jpeg",
    alt: "Design studio personalization",
    title: "Personalizing Your Home at the Design Studio",
  },
  {
    img: "/images/aerial-view-of-lake-and-pool-at-wendell-falls-by-brookfield-residential-in-wendell-nc-800.jpg",
    alt: "Community amenities",
    title: "Why Master-Planned Communities Are Thriving",
  },
  {
    img: "/images/couple-fishing-at-heritage-shores-in-bridgeville-de-800.jpg",
    alt: "Energy efficiency in new homes",
    title: "Understanding Energy-Efficient Construction Standards",
  },
];

export const US_DIRECTORY_COLS: StateDirectory[][] = [
  [
    { state: "Arizona", counties: ["Maricopa County", "Pinal County"] },
    {
      state: "California",
      counties: [
        "Alameda County",
        "Contra Costa County",
        "Los Angeles County",
        "Napa County",
        "Orange County",
        "Riverside County",
        "San Bernardino County",
        "San Diego County",
      ],
    },
  ],
  [
    {
      state: "Colorado",
      counties: ["Adams County", "Arapahoe County", "Denver County", "Weld County"],
    },
    { state: "Delaware", counties: ["Sussex County"] },
    { state: "Maryland", counties: ["Charles County", "Frederick County"] },
  ],
  [
    { state: "North Carolina", counties: ["Wake County"] },
    { state: "South Carolina", counties: ["York County"] },
    {
      state: "Texas",
      counties: ["Bastrop County", "Bexar County", "Hays County", "Travis County"],
    },
    { state: "Virginia", counties: ["Loudoun County", "Prince William County"] },
  ],
];

export const CANADA_DIRECTORY: StateDirectory[] = [
  { state: "Alberta", counties: ["Calgary and Area", "Edmonton and Area"] },
  { state: "Ontario", counties: ["Greater Toronto Area"] },
];

export const WHERE_WE_BUILD_US: DrawerStateGroup[] = [
  {
    state: "Arizona",
    counties: [
      { name: "Maricopa County", city: "Avondale", img: "/images/maricopa-count-arizona.jpg" },
      { name: "Pinal County", city: "Apache Junction", img: "/images/pinal-county-arizona.jpg" },
    ],
  },
  {
    state: "California",
    counties: [
      { name: "Alameda County", city: "Fremont", img: "/images/alameda-county-california.jpg" },
      { name: "Los Angeles County", city: "Arcadia", img: "/images/los-angeles-county-california.jpg" },
      { name: "Napa County", city: "Napa", img: "/images/napa-county.jpg" },
      { name: "Orange County", city: "Irvine", img: "/images/orange-county-california.jpg" },
      { name: "Placer County", city: "Roseville", img: "/images/placer-county.jpg" },
      { name: "San Bernardino County", city: "Ontario", img: "/images/san-bernadino-county-california.jpg" },
      { name: "Santa Clara County", city: "San Jose", img: "/images/santa-clara-county.jpg" },
    ],
  },
  {
    state: "Colorado",
    counties: [
      { name: "Adams County", city: "Brighton", img: "/images/adams-county-colorado.jpg" },
      { name: "Denver County", city: "Denver", img: "/images/denver-county-colorado.jpg" },
      { name: "Jefferson County", city: "Lakewood", img: "/images/jefferson-county-colorado.jpg" },
      { name: "Weld County", city: "Firestone", img: "/images/weld-county-denver.jpg" },
    ],
  },
  {
    state: "Delaware",
    counties: [
      { name: "Sussex County", city: "Bridgeville", img: "/images/sussex-county-delaware-670x376.jpg" },
    ],
  },
  {
    state: "Maryland",
    counties: [
      { name: "Charles County", city: "White Plains", img: "/images/charles-county-maryland.jpg" },
      { name: "Talbot County", city: "Easton", img: "/images/talbot-county-maryland.jpg" },
    ],
  },
  {
    state: "North Carolina",
    counties: [
      { name: "Wake County", city: "Wendell", img: "/images/wake-county-south-carolina.jpg" },
    ],
  },
  {
    state: "South Carolina",
    counties: [
      { name: "Berkeley County", city: "Charleston", img: "/images/berkeley-county-south-carolina.jpg" },
    ],
  },
  {
    state: "Texas",
    counties: [
      { name: "Collin County", city: "McKinney", img: "/images/collin-county-1.jpg" },
      { name: "Harris County", city: "Houston", img: "/images/harris-county-texas.jpg" },
      { name: "Hays County", city: "San Marcos", img: "/images/hays-county-texas.jpg" },
      { name: "Travis County", city: "Austin", img: "/images/travis-county-texas.jpg" },
    ],
  },
  {
    state: "Virginia",
    counties: [
      { name: "Frederick County", city: "Winchester", img: "/images/frederick-county-virginia.jpg" },
      { name: "Stafford County", city: "Stafford", img: "/images/stafford-county.jpg" },
    ],
  },
];

export const WHERE_WE_BUILD_CANADA: DrawerStateGroup[] = [
  {
    state: "Alberta",
    counties: [
      { name: "Calgary and Area", city: "Calgary", img: "/images/calgary-alberta-canada.jpg" },
      { name: "Edmonton and Area", city: "Edmonton", img: "/images/edmonton-alberta-canada.jpg" },
    ],
  },
  {
    state: "Ontario",
    counties: [
      { name: "Greater Toronto Area", city: "Toronto", img: "/images/toronto-ontario-canada.jpg" },
    ],
  },
];
