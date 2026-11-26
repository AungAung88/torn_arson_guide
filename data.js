/**
 * ============================================================
 * TORN CITY — CRIME 2.0 ARSON GUIDE
 * data.js — Building & Crime Data
 * ============================================================
 *
 * HOW TO ADD A NEW BUILDING:
 * ---------------------------
 * Add a new entry to the BUILDINGS array following this template:
 *
 *   {
 *     id: 'building-id',          // unique kebab-case ID (no spaces)
 *     name: 'Building Name',      // display name
 *     category: 'commercial',     // residential | commercial | industrial | institutional | entertainment
 *     crimes: []                  // leave empty [] until you have data, then add crime objects
 *   }
 *
 * HOW TO ADD A CRIME VARIANT TO A BUILDING:
 * ------------------------------------------
 * Push a crime object into a building's `crimes` array:
 *
 *   {
 *     id: 'unique-crime-id',
 *     type: 'simple',             // simple | accidental | insurance
 *     nerve: 5,                   // nerve cost (number, or null if unknown)
 *     damageMode: 'over',         // total | over | under | between | any
 *     damageValue: 80,            // % value for over/under (e.g. 80 means >80%)
 *     damageRange: [40, 60],      // [min, max] only used when damageMode is 'between'
 *     requiredItems: ['Item Name'], // items REQUIRED to attempt this crime
 *     optionalItems: ['Item Name'], // items that influence damage output (optional)
 *     reward: '$X,XXX–$XX,XXX',   // reward range string (or null if unknown)
 *     jailTime: '10 min',         // jail time on failure (or null if unknown)
 *     description: 'Description', // what this crime involves
 *     tip: 'Pro tip text'         // helpful advice
 *   }
 *
 * CATEGORIES:
 * -----------
 * residential   — homes, apartments, villas, shacks, etc.
 * commercial    — shops, offices, services, agencies
 * industrial    — warehouses, factories, plants, workshops
 * institutional — banks, hospitals, churches, colleges, police
 * entertainment — casinos, clubs, bars, theatres, arcades
 *
 * ============================================================
 */

'use strict';

window.BUILDINGS = [

  // ── A ──────────────────────────────────────────────────────
  {
    id: 'ad-agency',
    name: 'Ad Agency',
    category: 'commercial',
    crimes: [
      // Add crime variants here when data is available
    ]
  },
  {
    id: 'apartment',
    name: 'Apartment',
    category: 'residential',
    crimes: []
  },
  {
    id: 'arcade',
    name: 'Arcade',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'arms-warehouse',
    name: 'Arms Warehouse',
    category: 'industrial',
    crimes: []
  },

  // ── B ──────────────────────────────────────────────────────
  {
    id: 'bank',
    name: 'Bank',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'barbershop',
    name: 'Barbershop',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'bazaar',
    name: 'Bazaar',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'beach-hut',
    name: 'Beach Hut',
    category: 'residential',
    crimes: []
  },
  {
    id: 'bordello',
    name: 'Bordello',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'bowling-alley',
    name: 'Bowling Alley',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'bungalow',
    name: 'Bungalow',
    category: 'residential',
    crimes: []
  },
  {
    id: 'bus-terminal',
    name: 'Bus Terminal',
    category: 'commercial',
    crimes: []
  },

  // ── C ──────────────────────────────────────────────────────
  {
    id: 'cafe',
    name: 'Cafe',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'car-showroom',
    name: 'Car Showroom',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'car-wash',
    name: 'Car Wash',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'casino',
    name: 'Casino',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'chiropractors-office',
    name: 'Chiropractors Office',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'church',
    name: 'Church',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'cinema',
    name: 'Cinema',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'cleaning-agency',
    name: 'Cleaning Agency',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'clothing-store',
    name: 'Clothing Store',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'college',
    name: 'College',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'cruise-line',
    name: 'Cruise Line',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'cybercafe',
    name: 'Cybercafe',
    category: 'commercial',
    crimes: []
  },

  // ── D ──────────────────────────────────────────────────────
  {
    id: 'data-center',
    name: 'Data Center',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'detective-agency',
    name: 'Detective Agency',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'diner',
    name: 'Diner',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'distillery',
    name: 'Distillery',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'drugslab',
    name: 'Drugslab',
    category: 'industrial',
    crimes: []
  },

  // ── E ──────────────────────────────────────────────────────
  {
    id: 'electrical-substation',
    name: 'Electrical SubStation',
    category: 'industrial',
    crimes: []
  },

  // ── F ──────────────────────────────────────────────────────
  {
    id: 'factory',
    name: 'Factory',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'farmhouse',
    name: 'Farmhouse',
    category: 'residential',
    crimes: []
  },
  {
    id: 'fertilizer-plant',
    name: 'Fertilizer Plant',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'flower-shop',
    name: 'Flower Shop',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'forgery-workshop',
    name: 'Forgery Workshop',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'funeral-parlor',
    name: 'Funeral Parlor',
    category: 'commercial',
    crimes: []
  },

  // ── G ──────────────────────────────────────────────────────
  {
    id: 'game-shop',
    name: 'Game Shop',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'grocery-store',
    name: 'Grocery Store',
    category: 'commercial',
    crimes: []
  },

  // ── H ──────────────────────────────────────────────────────
  {
    id: 'hair-salon',
    name: 'Hair Salon',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'hardware-store',
    name: 'Hardware Store',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'hospital',
    name: 'Hospital',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'hotel',
    name: 'Hotel',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'hunting-lodge',
    name: 'Hunting Lodge',
    category: 'residential',
    crimes: []
  },

  // ── J ──────────────────────────────────────────────────────
  {
    id: 'jewelry-store',
    name: 'Jewelry Store',
    category: 'commercial',
    crimes: []
  },

  // ── L ──────────────────────────────────────────────────────
  {
    id: 'laboratory',
    name: 'Laboratory',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'lakehouse',
    name: 'Lakehouse',
    category: 'residential',
    crimes: []
  },
  {
    id: 'law-firm',
    name: 'Law Firm',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'library',
    name: 'Library',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'lingerie-store',
    name: 'Lingerie Store',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'liquor-store',
    name: 'Liquor Store',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'luxury-villa',
    name: 'Luxury Villa',
    category: 'residential',
    crimes: []
  },

  // ── M ──────────────────────────────────────────────────────
  {
    id: 'manor-house',
    name: 'Manor House',
    category: 'residential',
    crimes: []
  },
  {
    id: 'mechanic-shop',
    name: 'Mechanic Shop',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'medical-center',
    name: 'Medical Center',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'mobile-home',
    name: 'Mobile Home',
    category: 'residential',
    crimes: []
  },
  {
    id: 'motorcycle-club',
    name: 'Motorcycle Club',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'music-store',
    name: 'Music Store',
    category: 'commercial',
    crimes: []
  },

  // ── N ──────────────────────────────────────────────────────
  {
    id: 'nightclub',
    name: 'Nightclub',
    category: 'entertainment',
    crimes: []
  },

  // ── O ──────────────────────────────────────────────────────
  {
    id: 'office-block',
    name: 'Office Block',
    category: 'commercial',
    crimes: []
  },

  // ── P ──────────────────────────────────────────────────────
  {
    id: 'palace',
    name: 'Palace',
    category: 'residential',
    crimes: []
  },
  {
    id: 'paper-mill',
    name: 'Paper Mill',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'penthouse',
    name: 'Penthouse',
    category: 'residential',
    crimes: []
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'police-safehouse',
    name: 'Police Safehouse',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'post-office',
    name: 'Post Office',
    category: 'institutional',
    crimes: []
  },
  {
    id: 'private-security',
    name: 'Private Security',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'pub',
    name: 'Pub',
    category: 'entertainment',
    crimes: []
  },

  // ── R ──────────────────────────────────────────────────────
  {
    id: 'ranch',
    name: 'Ranch',
    category: 'residential',
    crimes: []
  },
  {
    id: 'recycling-facility',
    name: 'Recycling Facility',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    category: 'commercial',
    crimes: []
  },

  // ── S ──────────────────────────────────────────────────────
  {
    id: 'self-storage-container',
    name: 'Self Storage Container',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'shack',
    name: 'Shack',
    category: 'residential',
    crimes: []
  },
  {
    id: 'shopping-mall',
    name: 'Shopping Mall',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'slaughter-house',
    name: 'Slaughter House',
    category: 'industrial',
    crimes: []
  },
  {
    id: 'sports-arena',
    name: 'Sports Arena',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'strip-club',
    name: 'Strip Club',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'sub-urban-home',
    name: 'Sub Urban Home',
    category: 'residential',
    crimes: []
  },
  {
    id: 'supermarket',
    name: 'Supermarket',
    category: 'commercial',
    crimes: []
  },

  // ── T ──────────────────────────────────────────────────────
  {
    id: 'theatre',
    name: 'Theatre',
    category: 'entertainment',
    crimes: []
  },
  {
    id: 'townhouse',
    name: 'Townhouse',
    category: 'residential',
    crimes: []
  },
  {
    id: 'toy-shop',
    name: 'Toy Shop',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'travel-agent',
    name: 'Travel Agent',
    category: 'commercial',
    crimes: []
  },
  {
    id: 'tv-studio',
    name: 'TV Studio',
    category: 'commercial',
    crimes: []
  },

  // ── W ──────────────────────────────────────────────────────
  {
    id: 'warehouse',
    name: 'Warehouse',
    category: 'industrial',
    crimes: []
  },

];

/* ============================================================
   CATEGORY METADATA
   Used for display labels, icons, and filter colors.
   ============================================================ */
window.CATEGORIES = {
  residential:   { label: 'Residential',   icon: '🏠', color: '#60a5fa' },
  commercial:    { label: 'Commercial',    icon: '🏪', color: '#a78bfa' },
  industrial:    { label: 'Industrial',    icon: '🏭', color: '#fb923c' },
  institutional: { label: 'Institutional', icon: '🏛️', color: '#34d399' },
  entertainment: { label: 'Entertainment', icon: '🎭', color: '#f472b6' },
};

/* ============================================================
   CRIME TYPE METADATA
   ============================================================ */
window.CRIME_TYPES = {
  simple:     { label: 'Simple Arson',              icon: '🔥', badgeClass: 'badge-simple' },
  accidental: { label: 'Accidental Cause',          icon: '🎭', badgeClass: 'badge-accidental' },
  insurance:  { label: 'Accidental + Insurance',    icon: '📄', badgeClass: 'badge-insurance' },
};

/* ============================================================
   DAMAGE MODE METADATA
   ============================================================ */
window.DAMAGE_MODES = {
  total:   { label: 'Total Destruction', icon: '💥', desc: '100% damage required' },
  over:    { label: 'More than',         icon: '📈', desc: 'Damage must exceed threshold' },
  under:   { label: 'Less than',         icon: '📉', desc: 'Damage must stay below threshold' },
  between: { label: 'Between',           icon: '↔️', desc: 'Damage must land in a specific range' },
  any:     { label: 'Any Damage',        icon: '🎯', desc: 'No specific damage requirement' },
};