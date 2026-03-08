export type AreaServed = {
  city: string;
  zip: string;
  cityState: string;
  cityStateZip: string;
  slug: string;
  href: string;
};

const AREA_ROWS = [
  ["Los Angeles", "90001"],
  ["Santa Monica", "90401"],
  ["Beverly Hills", "90210"],
  ["West Hollywood", "90069"],
  ["Culver City", "90230"],
  ["Inglewood", "90301"],
  ["Hawthorne", "90250"],
  ["El Segundo", "90245"],
  ["Manhattan Beach", "90266"],
  ["Hermosa Beach", "90254"],
  ["Redondo Beach", "90277"],
  ["Torrance", "90501"],
  ["Gardena", "90247"],
  ["Carson", "90745"],
  ["Long Beach", "90802"],
  ["Lakewood", "90712"],
  ["Paramount", "90723"],
  ["Downey", "90241"],
  ["Norwalk", "90650"],
  ["Whittier", "90602"],
  ["Montebello", "90640"],
  ["Alhambra", "91801"],
  ["Pasadena", "91101"],
  ["South Pasadena", "91030"],
  ["San Marino", "91108"],
  ["Arcadia", "91007"],
  ["Monrovia", "91016"],
  ["Duarte", "91010"],
  ["Glendale", "91203"],
  ["Burbank", "91502"],
  ["San Fernando", "91340"],
  ["Santa Clarita", "91350"],
  ["Calabasas", "91302"],
  ["Agoura Hills", "91301"],
  ["Malibu", "90265"],
  ["Topanga", "90290"],
  ["Hidden Hills", "91302"],
  ["Bell", "90201"],
  ["Bell Gardens", "90201"],
  ["Maywood", "90270"],
  ["Cudahy", "90201"],
  ["South Gate", "90280"],
  ["Lynwood", "90262"],
  ["Compton", "90220"],
  ["La Mirada", "90638"],
  ["La Habra Heights", "90631"],
  ["La Puente", "91744"],
  ["Industry", "91744"],
  ["West Covina", "91790"],
  ["Covina", "91722"],
  ["Azusa", "91702"],
  ["Claremont", "91711"],
] as const;

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const AREAS_SERVED: AreaServed[] = AREA_ROWS.map(([city, zip]) => {
  const cityState = `${city} CA`;
  const cityStateZip = `${cityState} ${zip}`;
  const slug = `${toSlug(city)}-ca-${zip}`;

  return {
    city,
    zip,
    cityState,
    cityStateZip,
    slug,
    href: `/near-${slug}`,
  };
});

const AREAS_BY_SLUG = new Map(AREAS_SERVED.map((area) => [area.slug, area]));

export const getAreaBySlug = (slug: string) => AREAS_BY_SLUG.get(slug);
