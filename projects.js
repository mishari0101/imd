/*
  PROJECT DATA — real Flux Media projects (live deployments)
  ------------
  To add a new project: copy one object below, paste it into the array,
  and change the values. The featured section, grid and filters update automatically.

  Fields:
    id          - unique, lowercase, no spaces
    title       - project name as shown on the live site
    category    - must match one of the CATEGORIES below
    description - one short sentence
    image       - path to a real screenshot of the live site (assets/projects/...)
    url         - live website link (opens in a new tab)
    featured    - set true on ONE project to feature it at the top
*/

const CATEGORIES = [
  "All",
  "Photography",
  "Hotel",
  "Restaurant / Cafe",
  "Fashion / E-commerce"
];

const PROJECTS = [
  {
    id: "aacliq-photography",
    title: "AA CLIQ Photography",
    category: "Photography",
    description: "A professional photography studio website covering weddings, portraits, birthdays and commercial shoots — built to turn visitors into bookings.",
    image: "assets/projects/aacliq-photography.jpg",
    url: "https://aacliqphotography.netlify.app",
    featured: true
  },
  {
    id: "serenity-bay-resort",
    title: "Serenity Bay Resort",
    category: "Hotel",
    description: "A luxury resort & villa website presenting accommodations, dining and island experiences with a calm, premium digital experience.",
    image: "assets/projects/serenity-bay-resort.jpg",
    url: "https://prehotel.netlify.app"
  },
  {
    id: "atelier-noir-cafe",
    title: "Atelier Noir Café",
    category: "Restaurant / Cafe",
    description: "A refined café website for a specialty coffee roastery and French patisserie — menu, brand story and reservations in one polished experience.",
    image: "assets/projects/atelier-noir-cafe.jpg",
    url: "https://hsfcafe.netlify.app"
  },
  {
    id: "noir-streetwear",
    title: "NØIR Streetwear",
    category: "Fashion / E-commerce",
    description: "A high-end streetwear product website built around a premium everyday hoodie — bold visuals with a smooth path to purchase.",
    image: "assets/projects/noir-streetwear.jpg",
    url: "https://earnest-syrniki-14246f.netlify.app"
  },
  {
    id: "aa-photography",
    title: "AA Photography",
    category: "Photography",
    description: "A minimal, editorial portfolio website for a photographer — selected work presented through clean typography and whitespace.",
    image: "assets/projects/aa-photography.jpg",
    url: "https://jocular-custard-eb8519.netlify.app"
  },
  {
    id: "serene-palm-boutique-villa",
    title: "Serene Palm Boutique Villa",
    category: "Hotel",
    description: "A luxury boutique villa website for a six-key Negombo escape — private pool villas, curated tropical dining and direct WhatsApp booking.",
    image: "assets/projects/serene-palm-boutique-villa.jpg",
    url: "https://merry-figolla-788487.netlify.app"
  }
];
