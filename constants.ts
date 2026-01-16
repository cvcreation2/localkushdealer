import { Product, SiteSettings, StrainType } from './types';

// Images provided in the prompt mapped to usage
export const IMAGES = {
  HERO_BG: "https://fs.hubspotusercontent00.net/hubfs/6063852/CBDBanner-1.jpg",
  HERO_PLANT: "https://png.pngtree.com/png-vector/20230906/ourmid/pngtree-cannabis-plant-isolated-png-image_10006764.png",
  SMOKE_TEXTURE: "https://raw.githubusercontent.com/SochavaAG/example-my-code/master/pens/animation-smoke-fog/smoke.png",
  LEAF_DISPLAY: "https://images.stockcake.com/public/7/e/f/7ef513ec-9afa-49e4-bb57-6463f8c8f622_large/cannabis-leaf-display-stockcake.jpg",
  BUD_CLOSEUP_1: "https://img.freepik.com/premium-photo/medical-marijuana-flower-cannabis-flower-bud-weed-strain_1048944-28667331.jpg",
  BUD_CLOSEUP_2: "https://media.istockphoto.com/id/1313663860/photo/indoor-planting-of-marijuana-of-the-amnesia-haze-type.jpg?s=612x612&w=0&k=20&c=TmmRao_f2V_YtI5bU8nGpmfllMxNTEEDMiV4mqB1Jpc=",
  AI_CULTIVATION: "https://img.freepik.com/free-photo/cultivation-cannabis-natural-environment-created-with-help-generative-ai-technology_185193-161950.jpg?semt=ais_hybrid&w=740&q=80",
  TEXTURE_BG: "https://media.istockphoto.com/id/1147128047/photo/marijuana-cannabis-leaf-background.jpg?s=612x612&w=0&k=20&c=woKbMR-Hxj72CJ2pHOdfmpaGM8sDKr9QE1phw4ugJEA=",
  
  // Category Icons (kept for fallback or other uses)
  CAT_CANNABIS: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon01.png",
  CAT_CONCENTRATES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon02.png",
  CAT_EDIBLES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon03.png",
  CAT_VAPES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon06.png",
  CAT_CBD: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon05.png",
  CAT_ACCESSORIES: "https://goodlayers.b-cdn.net/cannamed/demo1/wp-content/uploads/sites/3/2020/04/icon04.png"
};

export const CATEGORY_IMAGES: Record<string, string> = {
  'Cannabis': "https://highgradeonly.com/wp-content/uploads/2022/03/gkm_feature_1x1-1024x1024.jpg",
  'Concentrates': "https://greensativa.com/wp-content/uploads/2024/03/close-up-image-of-cannabis-concentrates.jpg",
  'Edibles': "https://highroadedibles.imgix.net/Consumer/Cannabis-Products/HighRoadEdibles_09.202417691.jpg?auto=format&fit=clip&q=80&w=736",
  'Vapes': "https://cheechandchong.com/cdn/shop/articles/cheech-and-chong-vapes_ce0f0ba5-2bd2-4dfb-b94b-734322af824b.webp?v=1746117933&width=1100",
  'CBD': "https://chillbud.qodeinteractive.com/wp-content/uploads/2022/05/shop-img1.jpg",
  'Accessories': "https://www.gearpatrol.com/wp-content/uploads/sites/2/2023/04/Best-Rolling-Papers-Refresh-rolling-paper-packs-gold-joint-Lead-jpg.webp?w=1200&h=1080&crop=1",
  'Bulk': "https://www.bulkbuddy.co/wp-content/uploads/2021/09/ODvMgmUI-500x500.jpeg"
};

export const INITIAL_SETTINGS: SiteSettings = {
  primaryColor: '#059669', // Emerald 600
  announcementText: 'FREE SHIPPING ON ORDERS OVER $99 | BULK PRICING AVAILABLE',
  heroHeadline: 'Premium Cannabis Delivered Across Canada',
  contactEmail: 'contact@localkushdealer.ca',
  contactPhone: '+1 (800) 420-5555'
};

// Raw Bulk Buddy Data
const BULK_INVENTORY = [
  {
    "name": "Sour Apple Killer",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Sour-apple-killer-strain-1-500x500.jpg",
    "info": "THC: 24-30% | Apple/Candy/Citrus | Batch: Dec 20, 2025",
    "pricing_tiers": { "1 Ounce": 30.00, "Quarter Pound": 96.00, "Half Pound": 139.32, "Pound": 258.00 }
  },
  {
    "name": "94 Monkey (AAAA-)",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/94-Monkey-strain-500x500.jpg",
    "info": "THC: 23-29% | Diesel/Gas/Vanilla | Batch: Jan 8, 2026",
    "pricing_tiers": { "1 Ounce": 90.12, "Quarter Pound": 288.37, "Half Pound": 418.50, "Pound": 775.00 }
  },
  {
    "name": "94 Octane",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/11/94-octane-strain-1-500x500.jpg",
    "info": "THC: 25-30% | Diesel/Floral/Piney | Batch: Jan 13, 2025",
    "pricing_tiers": { "1 Ounce": 101.74, "Quarter Pound": 325.58, "Half Pound": 472.50, "Pound": 875.00 }
  },
  {
    "name": "Ace Killer OG",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Ace-killer-og-strain-500x500.jpg",
    "info": "THC: 23-29% | Citrus/Diesel/Kush | Batch: Jan 14, 2026",
    "pricing_tiers": { "1 Ounce": 93.02, "Quarter Pound": 297.67, "Half Pound": 432.00, "Pound": 800.00 }
  },
  {
    "name": "Afghani Death Bubba",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Afghani-death-bubba-strain-500x500.jpg",
    "info": "THC: 24-30% | Grape/Herbal/Spicy | Batch: Dec 31, 2025",
    "pricing_tiers": { "1 Ounce": 98.84, "Quarter Pound": 316.28, "Half Pound": 459.00, "Pound": 850.00 }
  },
  {
    "name": "Afghani Pink",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Afghani-pink-strain-500x500.jpg",
    "info": "THC: 24-31% | Diesel/Gas/Skunk | Batch: Dec 20, 2025",
    "pricing_tiers": { "1 Ounce": 107.56, "Quarter Pound": 344.19, "Half Pound": 499.50, "Pound": 925.00 }
  },
  {
    "name": "Ahi Tuna Kush",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/woocommerce-placeholder-500x500.png",
    "info": "THC: 24-30% | Citrus/Gas/Kush | Batch: Jan 16, 2026",
    "pricing_tiers": { "1 Ounce": 101.74, "Quarter Pound": 325.58, "Half Pound": 472.50, "Pound": 875.00 }
  },
  {
    "name": "Astro Pink Kush",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Atf-strain-500x500.jpg",
    "info": "THC: 25-30% | Berry/Candy/Vanilla | Batch: Jan 7, 2025",
    "pricing_tiers": { "1 Ounce": 104.65, "Quarter Pound": 334.88, "Half Pound": 486.00, "Pound": 900.00 }
  },
  {
    "name": "Punch Funk AAAA+ Craft",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Punch-funk-craft-strain-500x500.jpg",
    "info": "THC: 24-31%+ | Pineapple/Tropical/Grape | Batch: Dec 31, 2025",
    "pricing_tiers": { "1 Ounce": 113.37, "Quarter Pound": 362.79, "Half Pound": 526.50, "Pound": 975.00 }
  },
  {
    "name": "Ayahuasca Purple",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/ayahuasca-purple-strain-500x500.jpg",
    "info": "THC: 24-30% | Mango/Lavender/Nutty | Batch: Jan 14, 2026",
    "pricing_tiers": { "1 Ounce": 98.84, "Quarter Pound": 316.28, "Half Pound": 459.00, "Pound": 850.00 }
  },
  {
    "name": "Banana Punch AAAA+ Craft",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Banana-punch-craft-strain-500x500.jpg",
    "info": "THC: 24-31% | Berry/Fruity/Sour | Batch: Jan 1, 2026",
    "pricing_tiers": { "1 Ounce": 113.37, "Quarter Pound": 362.79, "Half Pound": 526.50, "Pound": 975.00 }
  },
  {
    "name": "Black Cherry OG",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2026/01/Black-chery-og-strain-500x500.jpg",
    "info": "THC: 24-30% | Berry/Fruity/Woody | Batch: Jan 9, 2026",
    "pricing_tiers": { "1 Ounce": 98.84, "Quarter Pound": 316.28, "Half Pound": 459.00, "Pound": 850.00 }
  },
  {
    "name": "Federal Reserve AAAA+ Craft",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Federal-reserve-craft-strain-500x500.jpg",
    "info": "THC: 24-31% | Fuel/Menthol/Pine | Batch: July 19, 2025",
    "pricing_tiers": { "1 Ounce": 122.09, "Quarter Pound": 390.70, "Half Pound": 567.00, "Pound": 1050.00 }
  },
  {
    "name": "Cereal Milk",
    "image": "https://www.bulkbuddy.co/wp-content/uploads/2025/11/Cereal-milk-strain-500x500.jpg",
    "info": "THC: 24-31% | Creamy/Sugary/Berry | Batch: Nov 28, 2025",
    "pricing_tiers": { "1 Ounce": 104.65, "Quarter Pound": 334.88, "Half Pound": 486.00, "Pound": 900.00 }
  }
];

// Helper to parse info string
const parseInfo = (info: string) => {
  const thcMatch = info.match(/THC:\s*([\d.-]+)%/);
  const thc = thcMatch ? parseFloat(thcMatch[1].split('-')[1] || thcMatch[1]) : 25;
  
  const flavorMatch = info.match(/\| (.*?) \|/);
  const flavors = flavorMatch ? flavorMatch[1].split('/').map(s => s.trim()) : ['Earth', 'Pine'];

  return { thc, flavors };
};

// Process Bulk Inventory into Product Format
const PROCESSED_INVENTORY: Product[] = BULK_INVENTORY.map((item, index) => {
  const { thc, flavors } = parseInfo(item.info);
  
  // Transform pricing tiers into variants
  const variants = Object.entries(item.pricing_tiers).map(([weight, price]) => ({
    weight,
    price
  }));

  // Determine Type (Indica/Sativa/Hybrid) - Heuristic based on name or random distribution for mock data stability
  let type = StrainType.HYBRID;
  if (item.name.toLowerCase().includes('indica') || item.name.toLowerCase().includes('pink') || item.name.toLowerCase().includes('death')) type = StrainType.INDICA;
  else if (item.name.toLowerCase().includes('sativa') || item.name.toLowerCase().includes('haze')) type = StrainType.SATIVA;
  else if (index % 3 === 0) type = StrainType.INDICA;

  return {
    id: item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: item.name,
    image: item.image,
    description: item.info, // Keeping raw info as description for accuracy
    type,
    category: 'Cannabis',
    price: item.pricing_tiers["1 Ounce"], // Base price is 1 Ounce
    thcPercent: thc,
    flavor: flavors,
    inStock: true,
    rating: 4.8 + (index % 3) * 0.1, // Mock rating
    reviews: 20 + index * 5, // Mock reviews
    variants: variants
  };
});

// Other non-cannabis products to keep the store populated
const OTHER_PRODUCTS: Product[] = [
   // --- VAPES ---
  {
    id: 'v1',
    name: 'THC Dual Chamber Disposable Vape | 6ML',
    type: StrainType.HYBRID,
    category: 'Vapes',
    price: 70.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2024/11/Gorilla-Glue-4-6000-mg-500x500.jpg",
    description: "Dual chamber design. Each side of the cartridge is filled with a different flavor with a total of 6 mL of THC oil.",
    inStock: true,
    brand: 'Keo Extracts',
    features: ["Standard 510 Thread", "USB-C charge port", "Rechargeable", "Dual chamber"]
  },
  {
    id: 'v2',
    name: 'THC Disposable Vape Pen | 2ML',
    type: StrainType.HYBRID,
    category: 'Vapes',
    price: 35.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2024/11/Gorilla-Glue-4-2000-mg-500x500.jpg",
    description: "Elevate your cannabis experience with Keo Extract's new disposable vape pen filled with 2 mL of THC oil.",
    inStock: true,
    brand: 'Keo Extracts',
    features: ["Standard 510 Thread", "USB-C charge port", "Rechargeable"]
  },
  // --- CONCENTRATES ---
  {
    id: '13',
    name: 'Ace Killer OG Shatter',
    type: 'Shatter',
    category: 'Concentrates',
    price: 21.00,
    image: "https://www.bulkbuddy.co/wp-content/uploads/2025/12/Ace-killer-og-shatters-w-500x500.jpg",
    description: 'Perfectly snaps. Flavors: Mint, Pine, Skunk, Vanilla.',
    inStock: true,
    rating: 5.0,
    reviews: 16,
    thcPercent: 78,
    texture: 'Snap & Pull'
  },
  // --- EDIBLES ---
  {
    id: 'e1',
    name: 'Almond Crunch Bar Chocolate',
    type: StrainType.CBD,
    category: 'Edibles',
    dosage: '500mg CBD',
    brand: 'Keo Edibles',
    price: 22.00,
    medical: ['Pain', 'Anxiety', 'Insomnia'],
    features: ['Relax', 'Calm'],
    image: 'https://www.bulkbuddy.co/wp-content/uploads/2025/10/Almond-crunch-chocolate-bar-500x500.jpg',
    description: 'Rich white chocolate blended and topped with ground almonds and calming CBD.',
    inStock: true
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  ...PROCESSED_INVENTORY,
  ...OTHER_PRODUCTS
];

export const MAIN_MENU = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'How to pay', path: '/how-to-pay' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Contact', path: '/contact' },
];

export const CATEGORIES = [
  { name: 'Cannabis', subcategories: [] },
  { name: 'Concentrates', subcategories: [] },
  { name: 'Edibles', subcategories: [] },
  { name: 'Vapes', subcategories: [] },
  { name: 'CBD', subcategories: [] },
  { name: 'Accessories', subcategories: [] },
];