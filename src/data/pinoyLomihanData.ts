import heroLomiImg from '../assets/images/hero_filipino_lomi_clean.png';
import boodleFeastImg from '../assets/images/boodle_feast_spread_1798563190820.jpg';
import partyTraysImg from '../assets/images/filipino_party_trays_1798563190119.jpg';
import bakeryOvenImg from '../assets/images/filipino_bakery_oven_1798563191715.jpg';
import pandesalRollImg from '../assets/images/pandesal_cutout.png';
import diningSpreadImg from '../assets/images/dining_table_spread.jpg';
import diningLomiImg from '../assets/images/dining_lomi_bowl.jpg';
import diningHaloHaloImg from '../assets/images/dining_halo_halo.jpg';
import dishChickenInasalImg from '../assets/images/dish_chicken_inasal.jpg';
import dishPalabokImg from '../assets/images/dish_palabok.jpg';
import dishLugawImg from '../assets/images/dish_lugaw.jpg';
import dishHaloHaloImg from '../assets/images/dish_halo_halo.jpg';
import dishLomiImg from '../assets/images/dish_lomi.jpg';
import dishBreadsCoffeeImg from '../assets/images/dish_breads_coffee.jpg';

export interface MenuDish {
  id: string;
  name: string;
  category: string;
  image: string;
  fallbackImage: string;
  alt: string;
}

export const BUSINESS = {
  legalName: 'Pinoy Lomihan Restaurant & Bakery LLC',
  brandName: 'Pinoy Lomihan',
  tagline: 'Panlasang Pinoy at Pangmasang Presyo',
  type: 'Filipino Restaurant & Bakery',
  sharjahAddress: 'Shop 3 & 4, Al Majaz 2, Sharjah, UAE',
  otherBranch: 'Fujairah branch',
  hours: 'Open daily 7AM–2AM',
  phoneDisplay: '+971 56 853 5381',
  phoneHref: 'tel:+971568535381',
  email: 'pinoylomihan@gmail.com',
  emailHref: 'mailto:pinoylomihan@gmail.com',
  instagramHandle: '@pinoylomihan_sharjah',
  instagramHref: 'https://instagram.com/pinoylomihan_sharjah',
  googleReviewCount: 134,
  deliveryPlatforms: ['Talabat', 'Noon', 'Keeta'] as const,
  credit: 'Demo concept by Logicstac Studio',
};

export const SITE_IMAGES = {
  heroLomi: heroLomiImg,
  boodleFeast: boodleFeastImg,
  partyTrays: partyTraysImg,
  bakeryOven: bakeryOvenImg,
  pandesalRoll: pandesalRollImg,
  diningSpread: diningSpreadImg,
  diningLomi: diningLomiImg,
  diningHaloHalo: diningHaloHaloImg,
  fallbackDish: dishLomiImg,
};

export const MENU_DISHES: MenuDish[] = [
  {
    id: 'chicken-inasal',
    name: 'Chicken Inasal',
    category: 'Filipino Grill',
    image: dishChickenInasalImg,
    fallbackImage: dishLomiImg,
    alt: 'Grilled Filipino Chicken Inasal leg quarter served with calamansi',
  },
  {
    id: 'palabok',
    name: 'Palabok',
    category: 'Noodles',
    image: dishPalabokImg,
    fallbackImage: dishLomiImg,
    alt: 'Plate of Filipino Pancit Palabok topped with shrimp, egg slices, chicharon, and scallions',
  },
  {
    id: 'lugaw',
    name: 'Lugaw',
    category: 'Comfort Bowl',
    image: dishLugawImg,
    fallbackImage: dishLomiImg,
    alt: 'Warm bowl of Filipino Lugaw garnished with toasted garlic, sliced egg, scallions, and calamansi',
  },
  {
    id: 'halo-halo',
    name: 'Halo-Halo',
    category: 'Dessert',
    image: dishHaloHaloImg,
    fallbackImage: diningHaloHaloImg,
    alt: 'Tall glass of Filipino Halo-Halo layered dessert topped with ube ice cream and leche flan',
  },
  {
    id: 'lomi',
    name: 'Lomi',
    category: 'Signature Bowl',
    image: dishLomiImg,
    fallbackImage: diningLomiImg,
    alt: 'Hearty bowl of Filipino Lomi thick egg noodles topped with chicharon and sliced egg',
  },
  {
    id: 'filipino-breads-coffee',
    name: 'Filipino Breads & Coffee',
    category: 'Bakery',
    image: dishBreadsCoffeeImg,
    fallbackImage: partyTraysImg,
    alt: 'Freshly baked golden Filipino pandesal bread rolls served beside a hot cup of coffee',
  },
];
