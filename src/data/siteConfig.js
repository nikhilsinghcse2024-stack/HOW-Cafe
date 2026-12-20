/**
 * HOW Cafe — Single source of truth for all business details, hours,
 * links, SEO, images, and feature flags.
 * Edit this file to update the website without touching any React components.
 */

export const siteConfig = {
  brandName: 'HOW Cafe',
  tagline: 'Good Food. Good Mood.',
  taglineHindi: 'अच्छा खाना, अच्छा मूड',
  isPureVeg: true,
  taxInclusive: false, // false -> shows "Prices as per menu"; true -> shows "Inclusive of all taxes"
  priceRangeLabel: 'Up to ₹200 per person',
  priceRangeSchema: 'Rs 1-200',
  avgPrepNote: 'Food is prepared fresh to order, so it can take a little longer at busy hours. Pre-order for pickup to save time.',
  seatingNote: 'Seating is limited, so reserve ahead for weekends.',
  // Convenience password for the local /admin dashboard (NOT real server-side security).
  // Change this before sharing your site publicly.
  adminPassword: 'CHANGE_ME',

  contact: {
    phoneDisplay: '+91 97610 22187',
    phoneHref: 'tel:+919761022187',
    phoneRaw: '097610 22187',
    whatsappNumber: '919761022187',
    whatsappDefaultMessage: "Hi HOW Cafe, I'd like to place an order / reserve a table.",
    email: 'hello@howcafeagra.in',
    addressLine1: 'Kamlanagar Main Market, opposite Canara Bank & V-Mart',
    addressLine2: 'Kaveri Kunj, Kamla Nagar, Agra, Uttar Pradesh 282005',
    fullAddress:
      'Kamlanagar Main Market, opposite Canara Bank & V-Mart, Kaveri Kunj, Kamla Nagar, Agra, Uttar Pradesh 282005',
    plusCode: '627C+RH Agra, Uttar Pradesh',
    landmarks: ['Kamla Nagar Main Market', 'Opposite Canara Bank & V-Mart', 'Kaveri Kunj'],
    geo: {
      latitude: 27.2145,
      longitude: 78.0215,
    },
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=HOW+Cafe,+Kamlanagar+Main+Market,+Kamla+Nagar,+Agra&t=&z=16&ie=UTF8&iwloc=&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=HOW+Cafe,+Kamlanagar+Main+Market,+opposite+Canara+Bank+V-Mart,+Kaveri+Kunj,+Kamla+Nagar,+Agra,+Uttar+Pradesh+282005',
    googleReviewsUrl:
      'https://www.google.com/maps/search/?api=1&query=HOW+Cafe,+Kamlanagar+Main+Market,+Kamla+Nagar,+Agra',
    googleWriteReviewUrl:
      'https://www.google.com/maps/search/?api=1&query=HOW+Cafe,+Kamlanagar+Main+Market,+Kamla+Nagar,+Agra',
  },

  rating: {
    ratingValue: 4.4,
    reviewCount: 22,
    platform: 'Google',
  },

  // Weekly opening hours (24-hour format in Asia/Kolkata timezone)
  hours: {
    timezone: 'Asia/Kolkata',
    schemaHours: 'Mo-Su 11:00-22:00',
    summary: 'Open Daily: 11:00 AM – 10:00 PM',
    schedule: {
      monday: { label: 'Monday', labelHi: 'सोमवार', open: '11:00', close: '22:00', display: '11:00 AM – 10:00 PM', closed: false },
      tuesday: { label: 'Tuesday', labelHi: 'मंगलवार', open: '11:00', close: '22:00', display: '11:00 AM – 10:00 PM', closed: false },
      wednesday: { label: 'Wednesday', labelHi: 'बुधवार', open: '11:00', close: '22:00', display: '11:00 AM – 10:00 PM', closed: false },
      thursday: { label: 'Thursday', labelHi: 'गुरुवार', open: '11:00', close: '22:00', display: '11:00 AM – 10:00 PM', closed: false },
      friday: { label: 'Friday', labelHi: 'शुक्रवार', open: '11:00', close: '22:00', display: '11:00 AM – 10:00 PM', closed: false },
      saturday: { label: 'Saturday', labelHi: 'शनिवार', open: '11:00', close: '22:00', display: '11:00 AM – 10:00 PM', closed: false },
      sunday: { label: 'Sunday', labelHi: 'रविवार', open: '11:00', close: '22:00', display: '11:00 AM – 10:00 PM', closed: false },
    },
  },

  // Offering badges (do NOT claim "spacious seating" or "fast service")
  facilities: [
    { id: 'dine-in', label: 'Dine-in', labelHi: 'डाइन-इन', icon: 'utensils' },
    { id: 'drive-through', label: 'Drive-through', labelHi: 'ड्राइव-थ्रू', icon: 'car' },
    { id: 'delivery', label: 'No-contact delivery', labelHi: 'नो-कॉन्टैक्ट डिलीवरी', icon: 'package' },
  ],

  // External online ordering links (leave empty string "" to hide the button)
  orderLinks: {
    orderOnlineUrl: '',
    zomatoUrl: '',
    swiggyUrl: '',
  },

  // Social links (each icon stays hidden while empty "")
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },

  // Editable About counters (placeholders for brand storytelling)
  counters: [
    { id: 'guests', value: 12000, suffix: '+', label: 'Happy guests served', labelHi: 'खुश मेहमान' },
    { id: 'items', value: 99, suffix: '', label: '100% Veg menu items', labelHi: 'शुद्ध शाकाहारी व्यंजन' },
    { id: 'rating', value: 4.4, suffix: '', decimals: 1, label: 'Google rating', labelHi: 'गूगल रेटिंग' },
  ],

  // Announcement bar rotating copy
  announcements: [
    { en: '100% Vegetarian', hi: '100% शुद्ध शाकाहारी' },
    { en: 'Dine-in', hi: 'डाइन-इन' },
    { en: 'Drive-through', hi: 'ड्राइव-थ्रू' },
    { en: 'No-contact delivery', hi: 'नो-कॉन्टैक्ट डिलीवरी' },
    { en: 'Order online', hi: 'ऑनलाइन ऑर्डर करें' },
  ],

  // Curated local studio photography generated for HOW Cafe
  images: {
    hero: '/src/assets/images/hero_cafe_1797785615142.jpg',
    burgerFries: '/src/assets/images/special_burger_fries_1797785612640.jpg',
    pastaGarlic: '/src/assets/images/signature_pasta_1797785616317.jpg',
    drinks: '/src/assets/images/cold_coffee_shakes_1797785616283.jpg',
    momos: '/src/assets/images/kurkure_momos_1797785617216.jpg',
    pizzaBrownie: '/src/assets/images/pizza_brownie_1797785617196.jpg',
  },

  seo: {
    siteUrl: 'https://howcafeagra.in',
    defaultTitle: 'HOW Cafe – Best Pure Veg Cafe in Kamla Nagar, Agra',
    defaultDescription:
      'HOW Cafe in Kamla Nagar Main Market, Agra (opposite Canara Bank & V-Mart): 100% vegetarian cafe serving cold coffee, shakes, pasta, momos, burgers & pizza. Dine-in, drive-through & no-contact delivery.',
    keywords: [
      'best cafe in Kamla Nagar Agra',
      'pure veg cafe in Agra',
      'cafe near Kamla Nagar market Agra',
      'cafe opposite Canara Bank Kamla Nagar',
      'drive-through cafe Agra',
      'budget cafe in Agra',
      'cold coffee and shakes Agra',
      'pasta and momos Agra',
      'HOW Cafe Agra',
    ],
  },
};
