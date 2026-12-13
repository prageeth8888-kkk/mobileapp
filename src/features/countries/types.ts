// The shape the app uses everywhere (cards, details, favourites).
export type CountrySummary = {
  code: string; // 3-letter code, e.g. "LKA"
  name: string;
  flag: string; // flag image URL
  region: string;
};

export type CountryDetails = CountrySummary & {
  capital: string;
  population: number;
};

// The shape the REST Countries v5 API sends back (only the fields we ask for).
export type ApiCountry = {
  names: { common: string };
  codes: { alpha_3: string };
  flag: { url_png: string };
  region: string;
  capitals?: { name: string }[];
  population?: number;
};

export type ApiListResponse = {
  data: { objects: ApiCountry[] };
};
