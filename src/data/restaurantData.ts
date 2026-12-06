export type MenuCategoryId =
  | 'all'
  | 'tandoor-indian'
  | 'indo-chinese'
  | 'continental'
  | 'cafe-desserts';

export type DietaryFilter = 'all' | 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  dietary: 'veg' | 'non-veg';
  priceInr: number;
  description: string;
  signature?: boolean;
  image?: string;
}

export interface CulinaryPillar {
  id: Exclude<MenuCategoryId, 'all'>;
  index: string;
  title: string;
  italicLead: string;
  subtitle: string;
  description: string;
  image: string;
  featuredDish: string;
}

export const BUSINESS_INFO = {
  name: 'Modern Musee',
  tagline: 'Where modern craft meets timeless flavor.',
  city: 'Ludhiana',
  neighbourhood: 'Rajguru Nagar',
  addressLine1: '187-A, Rajguru Nagar Market',
  addressLine2: 'Ludhiana, Punjab 141012',
  phoneDisplay: '+91 62397 13559',
  phoneHref: 'tel:+916239713559',
  email: 'reservations@modernmusee.in',
  instagramHandle: '@modernmuseeludhiana',
  instagramUrl: 'https://www.instagram.com/explore/tags/modernmusee/',
  hoursDays: 'Monday to Sunday',
  hoursTime: '11:00 AM – 11:00 PM',
  costForTwo: '₹1,000 for two (approx.)',
  rating: '4.4',
  ratingCount: '480+ local reviews',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Modern+Musee+187-A+Rajguru+Nagar+Market+Ludhiana+Punjab+141012',
} as const;

export const IMAGES = {
  hero: './src/assets/images/hero_modern_musee_1796574915456.jpg',
  tandoor: './src/assets/images/dish_tandoor_platter_1796574915418.jpg',
  continental: './src/assets/images/dish_pasta_pizza_1796574915870.jpg',
  indoChinese: './src/assets/images/dish_gyoza_wok_1796574918069.jpg',
  cafe: './src/assets/images/cafe_coffee_dessert_1796574917219.jpg',
  ambiance: './src/assets/images/ambiance_daylight_lounge_1796574918322.jpg',
} as const;

export const CULINARY_PILLARS: CulinaryPillar[] = [
  {
    id: 'tandoor-indian',
    index: '01',
    title: 'Tandoor & North Indian',
    italicLead: 'Charred',
    subtitle: 'Smoky skewers, velvety gravies & clay-oven breads',
    description:
      'Slow-marinated Paneer Malai Tikka, charcoal-kissed Tandoori Chicken, and rich Handi gravies finished over glowing embers.',
    image: IMAGES.tandoor,
    featuredDish: 'Paneer Malai Tikka',
  },
  {
    id: 'indo-chinese',
    index: '02',
    title: 'Indo-Chinese & Small Plates',
    italicLead: 'Crisp',
    subtitle: 'Pan-seared gyoza, glazed wings & high-flame wok classics',
    description:
      'Hand-pleated crispy gyoza, toasted-sesame chicken wings, and bold Rajguru Nagar wok favorites built for sharing across the table.',
    image: IMAGES.indoChinese,
    featuredDish: 'Pan-Seared Crispy Gyoza',
  },
  {
    id: 'continental',
    index: '03',
    title: 'Continental & Wood-Fired',
    italicLead: 'Artisanal',
    subtitle: 'Hand-stretched pizzas, slow-simmered pastas & bistro grills',
    description:
      'Blistered thin-crust pizzas, slow-simmered Spaghetti Bolognese, and warm sourdough plates crafted for relaxed Ludhiana evenings.',
    image: IMAGES.continental,
    featuredDish: 'Spaghetti Bolognese & Margherita',
  },
  {
    id: 'cafe-desserts',
    index: '04',
    title: 'Specialty Coffee & Desserts',
    italicLead: 'Slow',
    subtitle: 'Single-origin espresso, thick shakes & dark ganache tarts',
    description:
      'Bright afternoon pours in crystal glassware, cold-blended shakes, and molten chocolate desserts tailored for unhurried conversation.',
    image: IMAGES.cafe,
    featuredDish: 'Iced Espresso & Ganache Tart',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Tandoor & North Indian
  {
    id: 'paneer-malai-tikka',
    name: 'Paneer Malai Tikka',
    category: 'tandoor-indian',
    categoryLabel: 'Tandoor & North Indian',
    dietary: 'veg',
    priceInr: 365,
    description:
      'Cottage cheese marinated in saffron cream, cardamom, and white pepper, charred over charcoal and served with mint chutney.',
    signature: true,
    image: IMAGES.tandoor,
  },
  {
    id: 'tandoori-chicken',
    name: 'Charcoal Tandoori Chicken',
    category: 'tandoor-indian',
    categoryLabel: 'Tandoor & North Indian',
    dietary: 'non-veg',
    priceInr: 495,
    description:
      'Overnight spiced half-bird roasted in our clay tandoor, brushed with cultured butter and finished with pickled shallots.',
    signature: true,
    image: IMAGES.tandoor,
  },
  {
    id: 'paneer-lababdar',
    name: 'Paneer Lababdar',
    category: 'tandoor-indian',
    categoryLabel: 'Tandoor & North Indian',
    dietary: 'veg',
    priceInr: 395,
    description:
      'Simmered heirloom tomato and roasted cashew gravy folded with soft tandoor paneer and fenugreek butter.',
  },
  {
    id: 'rara-chicken',
    name: 'Rara Chicken Handi',
    category: 'tandoor-indian',
    categoryLabel: 'Tandoor & North Indian',
    dietary: 'non-veg',
    priceInr: 545,
    description:
      'Slow-braised bone-in chicken and spiced mince cooked in an earthen handi with roasted whole spices.',
  },
  {
    id: 'soya-malai-chaap',
    name: 'Afghani Malai Chaap',
    category: 'tandoor-indian',
    categoryLabel: 'Tandoor & North Indian',
    dietary: 'veg',
    priceInr: 335,
    description:
      'Tender soya chaap ribbons glazed in cream, crushed black pepper, and fresh coriander smoke.',
  },

  // Indo-Chinese & Small Plates
  {
    id: 'crispy-gyoza',
    name: 'Pan-Seared Crispy Gyoza',
    category: 'indo-chinese',
    categoryLabel: 'Indo-Chinese & Small Plates',
    dietary: 'veg',
    priceInr: 315,
    description:
      'Lace-crisp dumplings filled with charred shiitake, water chestnut, and scallion oil with house chili dip.',
    signature: true,
    image: IMAGES.indoChinese,
  },
  {
    id: 'smoked-chicken-wings',
    name: 'Sesame Glazed Chicken Wings',
    category: 'indo-chinese',
    categoryLabel: 'Indo-Chinese & Small Plates',
    dietary: 'non-veg',
    priceInr: 385,
    description:
      'Double-crisp wings tossed in caramelized soy-ginger reduction, toasted sesame, and red bird-eye chili.',
    signature: true,
    image: IMAGES.indoChinese,
  },
  {
    id: 'chilli-chicken-dry',
    name: 'Wok-Tossed Chilli Chicken',
    category: 'indo-chinese',
    categoryLabel: 'Indo-Chinese & Small Plates',
    dietary: 'non-veg',
    priceInr: 410,
    description:
      'High-flame wok classic with charred bell peppers, crushed garlic, spring onion greens, and dark soy.',
  },
  {
    id: 'honey-chilli-lotus',
    name: 'Crispy Lotus Stem & Water Chestnut',
    category: 'indo-chinese',
    categoryLabel: 'Indo-Chinese & Small Plates',
    dietary: 'veg',
    priceInr: 325,
    description:
      'Paper-thin crisp lotus stem glazed with wildflower honey, smoked chili flakes, and toasted white sesame.',
  },

  // Continental & Wood-Fired
  {
    id: 'spaghetti-bolognese',
    name: 'Spaghetti Bolognese',
    category: 'continental',
    categoryLabel: 'Continental & Wood-Fired',
    dietary: 'non-veg',
    priceInr: 445,
    description:
      'Four-hour slow-simmered ragù tossed with al-dente bronze-die spaghetti, aged parmesan, and sweet basil.',
    signature: true,
    image: IMAGES.continental,
  },
  {
    id: 'wood-fired-margherita',
    name: 'Artisan Margherita Pizza',
    category: 'continental',
    categoryLabel: 'Continental & Wood-Fired',
    dietary: 'veg',
    priceInr: 425,
    description:
      '48-hour fermented dough blistered crisp, topped with San Marzano tomato passata, fresh mozzarella, and basil oil.',
    signature: true,
    image: IMAGES.continental,
  },
  {
    id: 'truffle-mushroom-pizza',
    name: 'Wild Mushroom & Burrata Pizza',
    category: 'continental',
    categoryLabel: 'Continental & Wood-Fired',
    dietary: 'veg',
    priceInr: 495,
    description:
      'Roasted cremini mushrooms, thyme cream, charred crust, and chilled mozzarella di bufala finished with olive oil.',
  },
  {
    id: 'arrabbiata-penne',
    name: 'Smoked Tomato & Garlic Penne',
    category: 'continental',
    categoryLabel: 'Continental & Wood-Fired',
    dietary: 'veg',
    priceInr: 375,
    description:
      'Oven-blistered cherry tomatoes, roasted garlic confit, chili oil, and toasted herb sourdough crumb.',
  },

  // Specialty Coffee & Desserts
  {
    id: 'iced-espresso-latte',
    name: 'Layered Iced Espresso Latte',
    category: 'cafe-desserts',
    categoryLabel: 'Specialty Coffee & Desserts',
    dietary: 'veg',
    priceInr: 235,
    description:
      'Double ristretto poured over chilled velvety milk and crystal ice, subtly sweetened with Madagascar vanilla.',
    signature: true,
    image: IMAGES.cafe,
  },
  {
    id: 'dark-ganache-tart',
    name: '70% Dark Chocolate Ganache Tart',
    category: 'cafe-desserts',
    categoryLabel: 'Specialty Coffee & Desserts',
    dietary: 'veg',
    priceInr: 295,
    description:
      'Crisp cocoa sablé shell filled with silky Belgian dark chocolate ganache, flaky sea salt, and fresh berries.',
    signature: true,
    image: IMAGES.cafe,
  },
  {
    id: 'hazelnut-cold-brew',
    name: 'Roasted Hazelnut Cold Shake',
    category: 'cafe-desserts',
    categoryLabel: 'Specialty Coffee & Desserts',
    dietary: 'veg',
    priceInr: 255,
    description:
      '18-hour cold-steeped arabica blended with toasted Piedmont hazelnut praline and whipped cream.',
  },
  {
    id: 'biscoff-tiramisu',
    name: 'Espresso Mascarpone Tiramisu',
    category: 'cafe-desserts',
    categoryLabel: 'Specialty Coffee & Desserts',
    dietary: 'veg',
    priceInr: 310,
    description:
      'Espresso-soaked savoiardi layered with whipped mascarpone cream and dusted with Dutch-process cocoa.',
  },
];

export const GUEST_TESTIMONIALS = [
  {
    quote:
      'Warm lighting, unhurried hospitality, and the finest Paneer Malai Tikka and wood-fired pizza in Rajguru Nagar.',
    author: 'Simranjeet Kaur',
    context: 'Evening Dinner Guest · Ludhiana',
  },
  {
    quote:
      'Our go-to afternoon coffee and gyoza spot. Daylight pours through the windows by day, and by dusk it transforms into an intimate bistro.',
    author: 'Raghav Malhotra',
    context: 'Regular Patron · Sarabha Nagar',
  },
  {
    quote:
      'Every plate arrives piping hot—from Spaghetti Bolognese to Rara Chicken—with attentive staff who genuinely care about pacing.',
    author: 'Dr. Harpreet Gill',
    context: 'Family Table · Ludhiana',
  },
];
