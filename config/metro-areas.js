export const METRO_AREAS = {
  // Major US Metropolitan Areas
  'new-york': {
    name: 'New York Metro',
    cities: ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island', 'Newark', 'Jersey City'],
    state: 'NY/NJ',
    population: 20140470,
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  'los-angeles': {
    name: 'Los Angeles Metro',
    cities: ['Los Angeles', 'Long Beach', 'Anaheim', 'Glendale', 'Huntington Beach', 'Santa Ana'],
    state: 'CA',
    population: 13200998,
    coordinates: { lat: 34.0522, lng: -118.2437 }
  },
  'chicago': {
    name: 'Chicago Metro',
    cities: ['Chicago', 'Aurora', 'Rockford', 'Joliet', 'Naperville', 'Elgin'],
    state: 'IL',
    population: 9618502,
    coordinates: { lat: 41.8781, lng: -87.6298 }
  },
  'dallas': {
    name: 'Dallas-Fort Worth Metro',
    cities: ['Dallas', 'Fort Worth', 'Arlington', 'Plano', 'Garland', 'Irving'],
    state: 'TX',
    population: 7637387,
    coordinates: { lat: 32.7767, lng: -96.7970 }
  },
  'houston': {
    name: 'Houston Metro',
    cities: ['Houston', 'Sugar Land', 'The Woodlands', 'Pasadena', 'Pearland', 'League City'],
    state: 'TX',
    population: 7122240,
    coordinates: { lat: 29.7604, lng: -95.3698 }
  },
  'washington-dc': {
    name: 'Washington DC Metro',
    cities: ['Washington', 'Arlington', 'Alexandria', 'Rockville', 'Bethesda', 'Silver Spring'],
    state: 'DC/MD/VA',
    population: 6280487,
    coordinates: { lat: 38.9072, lng: -77.0369 }
  },
  'miami': {
    name: 'Miami Metro',
    cities: ['Miami', 'Fort Lauderdale', 'West Palm Beach', 'Hialeah', 'Pembroke Pines', 'Hollywood'],
    state: 'FL',
    population: 6138333,
    coordinates: { lat: 25.7617, lng: -80.1918 }
  },
  'philadelphia': {
    name: 'Philadelphia Metro',
    cities: ['Philadelphia', 'Camden', 'Wilmington', 'Chester', 'Reading', 'Allentown'],
    state: 'PA/NJ/DE',
    population: 6102434,
    coordinates: { lat: 39.9526, lng: -75.1652 }
  },
  'atlanta': {
    name: 'Atlanta Metro',
    cities: ['Atlanta', 'Sandy Springs', 'Roswell', 'Johns Creek', 'Albany', 'Warner Robins'],
    state: 'GA',
    population: 6089815,
    coordinates: { lat: 33.7490, lng: -84.3880 }
  },
  'boston': {
    name: 'Boston Metro',
    cities: ['Boston', 'Worcester', 'Providence', 'Cambridge', 'Newton', 'Somerville'],
    state: 'MA/RI/NH',
    population: 4873019,
    coordinates: { lat: 42.3601, lng: -71.0589 }
  },
  'phoenix': {
    name: 'Phoenix Metro',
    cities: ['Phoenix', 'Mesa', 'Chandler', 'Scottsdale', 'Tempe', 'Glendale'],
    state: 'AZ',
    population: 4845832,
    coordinates: { lat: 33.4484, lng: -112.0740 }
  },
  'san-francisco': {
    name: 'San Francisco Bay Area',
    cities: ['San Francisco', 'San Jose', 'Oakland', 'Fremont', 'Santa Clara', 'Sunnyvale'],
    state: 'CA',
    population: 4749008,
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  'detroit': {
    name: 'Detroit Metro',
    cities: ['Detroit', 'Grand Rapids', 'Warren', 'Sterling Heights', 'Ann Arbor', 'Lansing'],
    state: 'MI',
    population: 4392041,
    coordinates: { lat: 42.3314, lng: -83.0458 }
  },
  'seattle': {
    name: 'Seattle Metro',
    cities: ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue', 'Kent'],
    state: 'WA',
    population: 4018762,
    coordinates: { lat: 47.6062, lng: -122.3321 }
  },
  'minneapolis': {
    name: 'Minneapolis-St. Paul Metro',
    cities: ['Minneapolis', 'Saint Paul', 'Rochester', 'Bloomington', 'Duluth', 'Brooklyn Park'],
    state: 'MN',
    population: 3690261,
    coordinates: { lat: 44.9778, lng: -93.2650 }
  },
  'san-diego': {
    name: 'San Diego Metro',
    cities: ['San Diego', 'Chula Vista', 'Oceanside', 'Escondido', 'Carlsbad', 'El Cajon'],
    state: 'CA',
    population: 3298634,
    coordinates: { lat: 32.7157, lng: -117.1611 }
  },
  'tampa': {
    name: 'Tampa Bay Metro',
    cities: ['Tampa', 'St. Petersburg', 'Clearwater', 'Largo', 'Pinellas Park', 'Lakeland'],
    state: 'FL',
    population: 3175275,
    coordinates: { lat: 27.9506, lng: -82.4572 }
  },
  'denver': {
    name: 'Denver Metro',
    cities: ['Denver', 'Colorado Springs', 'Aurora', 'Lakewood', 'Thornton', 'Westminster'],
    state: 'CO',
    population: 2963821,
    coordinates: { lat: 39.7392, lng: -104.9903 }
  },
  'baltimore': {
    name: 'Baltimore Metro',
    cities: ['Baltimore', 'Columbia', 'Germantown', 'Silver Spring', 'Waldorf', 'Glen Burnie'],
    state: 'MD',
    population: 2844510,
    coordinates: { lat: 39.2904, lng: -76.6122 }
  },
  'st-louis': {
    name: 'St. Louis Metro',
    cities: ['St. Louis', 'Kansas City', 'Springfield', 'Independence', 'Columbia', 'Lee\'s Summit'],
    state: 'MO/IL',
    population: 2820253,
    coordinates: { lat: 38.6270, lng: -90.1994 }
  },
  'las-vegas': {
    name: 'Las Vegas Metro',
    cities: ['Las Vegas', 'Henderson', 'Reno', 'North Las Vegas', 'Sparks', 'Carson City'],
    state: 'NV',
    population: 2265461,
    coordinates: { lat: 36.1699, lng: -115.1398 }
  },
  'portland': {
    name: 'Portland Metro',
    cities: ['Portland', 'Salem', 'Eugene', 'Gresham', 'Hillsboro', 'Bend'],
    state: 'OR/WA',
    population: 2512859,
    coordinates: { lat: 45.5152, lng: -122.6784 }
  },
  'orlando': {
    name: 'Orlando Metro',
    cities: ['Orlando', 'Kissimmee', 'Sanford', 'Lake Mary', 'Altamonte Springs', 'Winter Park'],
    state: 'FL',
    population: 2508970,
    coordinates: { lat: 28.5383, lng: -81.3792 }
  },
  'san-antonio': {
    name: 'San Antonio Metro',
    cities: ['San Antonio', 'Austin', 'Round Rock', 'Cedar Park', 'Georgetown', 'Pflugerville'],
    state: 'TX',
    population: 2550960,
    coordinates: { lat: 29.4241, lng: -98.4936 }
  },
  'charlotte': {
    name: 'Charlotte Metro',
    cities: ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem', 'Fayetteville'],
    state: 'NC/SC',
    population: 2660329,
    coordinates: { lat: 35.2271, lng: -80.8431 }
  },
  'pittsburgh': {
    name: 'Pittsburgh Metro',
    cities: ['Pittsburgh', 'Allentown', 'Erie', 'Reading', 'Scranton', 'Bethlehem'],
    state: 'PA',
    population: 2370930,
    coordinates: { lat: 40.4406, lng: -79.9959 }
  },
  'sacramento': {
    name: 'Sacramento Metro',
    cities: ['Sacramento', 'Stockton', 'Modesto', 'Salinas', 'Visalia', 'Fresno'],
    state: 'CA',
    population: 2397382,
    coordinates: { lat: 38.5816, lng: -121.4944 }
  },
  'kansas-city': {
    name: 'Kansas City Metro',
    cities: ['Kansas City', 'Overland Park', 'Kansas City KS', 'Olathe', 'Topeka', 'Independence'],
    state: 'MO/KS',
    population: 2192035,
    coordinates: { lat: 39.0997, lng: -94.5786 }
  },
  'columbus': {
    name: 'Columbus Metro',
    cities: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron', 'Dayton'],
    state: 'OH',
    population: 2138926,
    coordinates: { lat: 39.9612, lng: -82.9988 }
  },
  'indianapolis': {
    name: 'Indianapolis Metro',
    cities: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Carmel', 'Fishers'],
    state: 'IN',
    population: 2111040,
    coordinates: { lat: 39.7684, lng: -86.1581 }
  },
  'jacksonville': {
    name: 'Jacksonville Metro',
    cities: ['Jacksonville', 'Tallahassee', 'Gainesville', 'Palm Bay', 'Melbourne', 'Titusville'],
    state: 'FL',
    population: 1605848,
    coordinates: { lat: 30.3322, lng: -81.6557 }
  },

  // Special Florida Metro Areas (Your Specific Locations)
  'st-augustine-daytona': {
    name: 'St. Augustine - Daytona Beach Metro',
    cities: ['St. Augustine', 'Daytona Beach', 'Ormond Beach', 'Port Orange', 'Palm Coast', 'Flagler Beach'],
    state: 'FL',
    population: 685306,
    coordinates: { lat: 29.6516, lng: -81.0998 },
    special: true,
    description: 'Historic coastal Florida metro featuring America\'s oldest city and premier racing destination'
  }
};

export const getMetroByCity = (cityName) => {
  for (const [key, metro] of Object.entries(METRO_AREAS)) {
    if (metro.cities.some(city => 
      city.toLowerCase().includes(cityName.toLowerCase()) || 
      cityName.toLowerCase().includes(city.toLowerCase())
    )) {
      return { key, ...metro };
    }
  }
  return null;
};

export const getTopMetrosByPopulation = (limit = 10) => {
  return Object.entries(METRO_AREAS)
    .sort(([,a], [,b]) => b.population - a.population)
    .slice(0, limit)
    .map(([key, metro]) => ({ key, ...metro }));
};

export const getSpecialMetros = () => {
  return Object.entries(METRO_AREAS)
    .filter(([, metro]) => metro.special)
    .map(([key, metro]) => ({ key, ...metro }));
};

export const getFloridaMetros = () => {
  return Object.entries(METRO_AREAS)
    .filter(([, metro]) => metro.state === 'FL' || metro.state.includes('FL'))
    .map(([key, metro]) => ({ key, ...metro }));
};