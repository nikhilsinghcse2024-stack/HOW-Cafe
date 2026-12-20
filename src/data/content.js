import { siteConfig } from './siteConfig';

export const INITIAL_OFFERS = [
  {
    id: 'off-1',
    title: 'Burger, Fries & Cold Drink Combo',
    subtitle: 'Veg Cheese Burger + French Fries + Coke / Sprite / Pepsi (350 ml)',
    regularPrice: 289,
    comboPrice: 249,
    tag: 'Placeholder price — confirm at counter',
    items: ['bg-2', 'fr-4', 'cd-1'],
    image: siteConfig.images.burgerFries,
    active: true,
  },
  {
    id: 'off-2',
    title: 'Pasta & Shake Duo',
    subtitle: 'Mix Sauce Pasta + KitKat Shake',
    regularPrice: 290,
    comboPrice: 259,
    tag: 'Placeholder price — confirm at counter',
    items: ['ps-3', 'sh-4'],
    image: siteConfig.images.pastaGarlic,
    active: true,
  },
  {
    id: 'off-3',
    title: 'Student Quick Bite Combo',
    subtitle: "How's Special Maggie + Classic Cold Coffee",
    regularPrice: 250,
    comboPrice: 219,
    tag: 'Student combo · Placeholder price',
    items: ['mg-5', 'cc-1'],
    image: siteConfig.images.drinks,
    active: true,
  },
  {
    id: 'off-4',
    title: 'Share With Friends Platter',
    subtitle: "How's Special Pizza + How's Special Garlic Bread + 2 Virgin Mojitos",
    regularPrice: 600,
    comboPrice: 529,
    tag: 'Group combo · Placeholder price',
    items: ['pz-7', 'gb-5', 'mj-7'],
    image: siteConfig.images.pizzaBrownie,
    active: true,
  },
];

export const OFFER_OF_THE_DAY = {
  title: 'Offer of the Day: Afternoon Sip & Snack',
  description: 'Enjoy any Cold Coffee paired with Peri Peri Fries or Classic Garlic Toast at a special placeholder bundle.',
  code: 'HOWGOODMOOD',
  window: 'Happy Hours: 2:00 PM – 5:00 PM (placeholder — confirm in cafe)',
  placeholderNote: 'All combo prices and happy-hour timings are placeholders to be confirmed with the cafe.',
};

export const EVENT_PACKAGES = [
  {
    id: 'evt-birthday',
    name: 'Birthday Table Setup',
    guestsRange: '4 – 12 guests',
    pricePlaceholder: 'Custom quote (placeholder)',
    includes: [
      'Reserved corner seating for your group',
      'Simple warm table styling & balloons enquiry',
      'Custom vegetarian snacks, pizza & brownie platter',
      'Option to bring or coordinate a birthday cake',
    ],
  },
  {
    id: 'evt-kitty',
    name: 'Kitty Party & Friends Meetup',
    guestsRange: '6 – 16 guests',
    pricePlaceholder: 'Custom quote (placeholder)',
    includes: [
      'Curated tea, coffee, mojito & mocktail tray',
      'Mix of momos, sandwiches, pasta & garlic bread',
      'Relaxed music & cosy photo-friendly corners',
      'Flexible vegetarian menu within your budget',
    ],
  },
  {
    id: 'evt-team',
    name: 'Small Office / Team Catch-Up',
    guestsRange: '5 – 14 guests',
    pricePlaceholder: 'Custom quote (placeholder)',
    includes: [
      'Pre-ordered food ready around your arrival slot',
      'Easy bill-split & GST-style summary on request',
      'Hot coffees, cold coffees & light snack platters',
      'Advance booking recommended due to limited seating',
    ],
  },
];

export const GALLERY_ITEMS = [
  { id: 'gal-1', category: 'Ambience', title: 'Golden-Hour Archways', caption: 'Warm sand walls, brass pendants & cosy tables', image: siteConfig.images.hero, imgPos: 'center' },
  { id: 'gal-2', category: 'Food', title: "How's Special Burger & Fries", caption: 'Freshly toasted bun beside peri peri fries', image: siteConfig.images.burgerFries, imgPos: 'center' },
  { id: 'gal-3', category: 'Food', title: 'Mix Sauce Pasta & Garlic Bread', caption: 'Creamy pink sauce pasta topped with herbs & cheese', image: siteConfig.images.pastaGarlic, imgPos: 'center' },
  { id: 'gal-4', category: 'Drinks', title: 'Cold Coffee, Shake & Mojito', caption: 'Chilled sips crafted fresh for Agra afternoons', image: siteConfig.images.drinks, imgPos: 'center' },
  { id: 'gal-5', category: 'Food', title: 'Crispy Kurkure Momos', caption: 'Served golden with tangy chutney and dip', image: siteConfig.images.momos, imgPos: 'center' },
  { id: 'gal-6', category: 'Desserts', title: 'Pizza & Brownie Fudge', caption: 'Farmhouse pizza beside warm sizzling brownie', image: siteConfig.images.pizzaBrownie, imgPos: '82% center' },
  { id: 'gal-7', category: 'Events', title: 'Evening Hangouts', caption: 'Warm, welcoming vibe for friends, couples & families', image: siteConfig.images.hero, imgPos: '78% center' },
  { id: 'gal-8', category: 'Drinks', title: 'Classic Iced Cold Coffee', caption: 'Frothy house cold coffee swirled over ice', image: siteConfig.images.drinks, imgPos: '15% center' },
];

export const REEL_HIGHLIGHTS = [
  { id: 'reel-1', title: 'Morning Cold Coffee Pour', duration: '0:15', tag: 'Drinks', image: siteConfig.images.drinks, imgPos: '15% center' },
  { id: 'reel-2', title: 'Crispy Kurkure Momo Crunch', duration: '0:22', tag: 'Food', image: siteConfig.images.momos, imgPos: 'center' },
  { id: 'reel-3', title: 'Warm Brownie Melt', duration: '0:18', tag: 'Desserts', image: siteConfig.images.pizzaBrownie, imgPos: '85% center' },
  { id: 'reel-4', title: 'Golden Hour at HOW Cafe', duration: '0:20', tag: 'Ambience', image: siteConfig.images.hero, imgPos: 'center' },
];

export const AMBIENCE_CARDS = [
  {
    id: 'amb-1',
    audience: 'Friends',
    title: 'Loud laughs, shared pizzas',
    text: 'Order momos, fries, shakes, and a pizza to share without worrying about the bill.',
    image: siteConfig.images.momos,
    imgPos: 'center',
  },
  {
    id: 'amb-2',
    audience: 'Couples',
    title: 'Warm lights & quiet corners',
    text: 'Soft amber pendants, photo-friendly plaster corners, and chilled mocktails for easy dates.',
    image: siteConfig.images.hero,
    imgPos: '55% center',
  },
  {
    id: 'amb-3',
    audience: 'Students',
    title: 'Budget-friendly & chilled',
    text: 'Coffee starting at ₹60, Maggie bowls, and sandwiches made for post-class catch-ups.',
    image: siteConfig.images.drinks,
    imgPos: 'center',
  },
  {
    id: 'amb-4',
    audience: 'Families',
    title: '100% pure veg comfort',
    text: 'An all-vegetarian menu everyone at the table can enjoy comfortably, dine-in or takeaway.',
    image: siteConfig.images.pastaGarlic,
    imgPos: 'center',
  },
];

export const MOOD_PRESETS = [
  {
    id: 'caffeine',
    label: 'Need a caffeine kick',
    hint: 'Hot & Cold Coffee',
    categories: ['hot-coffee', 'cold-coffee'],
  },
  {
    id: 'sweet',
    label: 'Something sweet',
    hint: 'Brownies, Shakes & Hot Chocolate',
    categories: ['brownie', 'shakes', 'hot-chocolate'],
  },
  {
    id: 'quick',
    label: 'Quick bite',
    hint: 'Sandwiches, Burgers, Fries & Maggie',
    categories: ['sandwich', 'burger', 'fries', 'maggie'],
  },
  {
    id: 'meal',
    label: 'Full meal',
    hint: 'Pasta, Pizza & Chinese',
    categories: ['pasta', 'pizza', 'chinese'],
  },
  {
    id: 'share',
    label: 'Share with friends',
    hint: 'Momos, Nachos, Pizza & Garlic Bread',
    categories: ['momo', 'nachos', 'garlic-bread', 'pizza'],
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 'mood',
    question: "What's your mood right now?",
    options: [
      { value: 'chill', label: 'Cool & refreshed' },
      { value: 'comfort', label: 'Warm & cheesy' },
      { value: 'sweet', label: 'Sweet tooth' },
      { value: 'crunch', label: 'Crispy & bold' },
    ],
  },
  {
    id: 'hunger',
    question: 'How hungry are you?',
    options: [
      { value: 'sip', label: 'Just a sip' },
      { value: 'snack', label: 'Light snack' },
      { value: 'meal', label: 'Proper meal' },
      { value: 'group', label: 'Sharing with friends' },
    ],
  },
  {
    id: 'budget',
    question: 'Your budget per item?',
    options: [
      { value: 'low', label: 'Under ₹120' },
      { value: 'mid', label: '₹120 – ₹160' },
      { value: 'any', label: 'Treat yourself (up to ₹230)' },
    ],
  },
  {
    id: 'spice',
    question: 'Spicy or classic?',
    options: [
      { value: 'spicy', label: 'Bring the spice' },
      { value: 'mild', label: 'Keep it classic' },
    ],
  },
];

export const JOURNAL_ARTICLES = [
  {
    slug: 'best-budget-cafe-in-kamla-nagar-agra',
    title: 'Best Budget Cafe in Kamla Nagar, Agra: Good Food Under ₹200',
    excerpt: 'Looking for a relaxed, 100% vegetarian hangout in Kamla Nagar Main Market? Here is how to enjoy great coffee, pasta, and snacks without stretching your wallet.',
    readTime: '3 min read',
    date: 'Updated 2026',
    image: siteConfig.images.hero,
    keywords: ['best cafe in Kamla Nagar Agra', 'budget cafe in Agra', 'pure veg cafe in Agra'],
    body: [
      'Kamla Nagar has always been one of Agra’s liveliest neighbourhoods for students, families, and evening walkers. When hunger strikes near Kamla Nagar Main Market, finding a spot that feels warm, serves an entirely vegetarian menu, and stays genuinely affordable can be tricky.',
      'At HOW Cafe—right opposite Canara Bank and V-Mart in Kaveri Kunj—almost the entire menu sits comfortably within ₹200 per person. Warm coffees begin at ₹60, Veg Burgers at ₹80, Steam Momos at ₹90, and guest-favourite White or Red Sauce Pasta at ₹150.',
      'Whether you drop in for dine-in, roll past the drive-through window on your way home, or pre-order on WhatsApp to skip waiting during busy evening hours, you get freshly prepared vegetarian comfort food made to order.',
    ],
  },
  {
    slug: 'best-cold-coffee-and-shakes-in-agra',
    title: 'Best Cold Coffee & Shakes to Try in Kamla Nagar, Agra',
    excerpt: 'From frothy Classic Cold Coffee to KitKat Shakes and sparkling Blueberry Mojitos, explore our favourite ways to beat the Agra heat.',
    readTime: '3 min read',
    date: 'Updated 2026',
    image: siteConfig.images.drinks,
    keywords: ['cold coffee and shakes Agra', 'mojito Agra', 'cafe near Kamla Nagar market Agra'],
    body: [
      'Agra afternoons practically demand something chilled in your hand. At HOW Cafe, our drinks counter keeps things simple, frothy, and affordable—starting with Lemon and Peach Ice Tea at ₹99 and sparkling Mojitos at ₹110.',
      'Coffee lovers usually split between our Classic Cold Coffee (₹120), Hazelnut and Caramel twists (₹120), and indulgent KitKat or Oreo Cold Coffee (₹130). If you are in a dessert mood, the Chocolate Brownie Shake and KitKat Shake (both ₹130) pair wonderfully with Peri Peri Fries.',
      'Tip for drivers: pre-order your cold coffee or shake on the website or WhatsApp and swing by our drive-through pickup opposite V-Mart so your drink is blended fresh right as you arrive.',
    ],
  },
  {
    slug: 'how-to-plan-a-birthday-at-a-cafe',
    title: 'How to Plan a Cosy Birthday Party at a Cafe in Agra',
    excerpt: 'Small guest list, big memories: a simple checklist for booking your table, choosing vegetarian sharing platters, and keeping the evening effortless.',
    readTime: '4 min read',
    date: 'Updated 2026',
    image: siteConfig.images.pizzaBrownie,
    keywords: ['birthday cafe Agra', 'HOW Cafe Agra', 'pure veg cafe Kamla Nagar'],
    body: [
      'You do not need a giant banquet hall to throw a memorable birthday. A cosy corner table, warm lighting, good music, and food your friends actually love often make for the best evenings.',
      'First, pick a time slot early—especially on weekends—since seating at HOW Cafe is limited. Next, build a crowd-pleasing 100% vegetarian sharing spread: How’s Special Pizza (₹230), Kurkure Momos (₹110 / ₹130), Mix Sauce Pasta (₹160), Honey Chilli Potato (₹140), and a round of Sizzler or Nutella Brownies to finish.',
      'Reach out on WhatsApp or use our Events enquiry form at least a couple of days ahead so we can note your guest count, cake plan, and simple table setup preferences.',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Is the entire menu at HOW Cafe vegetarian?',
    a: 'Yes! HOW Cafe is 100% vegetarian. Every item on our menu—from burgers, momos, and Chinese to pasta, pizzas, and desserts—is completely vegetarian.',
  },
  {
    q: 'How long does food take?',
    a: 'Food is prepared fresh to order, so it can take a little longer at busy hours. Pre-order for pickup to save time.',
  },
  {
    q: 'Do you have a drive-through facility?',
    a: 'Yes. You can pre-order on this website or on WhatsApp, choose a pickup slot, and collect your order directly via drive-through pickup at Kamla Nagar Main Market, opposite Canara Bank & V-Mart.',
  },
  {
    q: 'Which areas do you deliver to?',
    a: 'We offer no-contact delivery around Kamla Nagar, Kaveri Kunj, and nearby areas of Agra. Share your location on WhatsApp while placing your order so we can confirm availability and delivery timing.',
  },
  {
    q: 'Can I reserve a table in advance?',
    a: 'Yes! Use our online Table Reservation form to pick a date, time slot (11:00 AM – 9:30 PM), and guest count. Seating is limited, so reserve ahead for weekends.',
  },
  {
    q: 'Where can I park near the cafe?',
    a: 'Paid and street-side parking options are available along Kamla Nagar Main Market near Canara Bank & V-Mart. For quick stops, our drive-through pickup lets you collect without searching for a long spot.',
  },
  {
    q: 'Do you host birthdays, kitty parties, or small get-togethers?',
    a: 'Yes! We welcome small birthdays, friends’ meetups, kitty parties, and team catch-ups. Submit an enquiry in our Events section with your preferred date, party size, and any cake or decoration request.',
  },
  {
    q: 'What payment modes do you accept?',
    a: 'We accept UPI, credit/debit cards, and cash. Orders placed through our website are confirmed on WhatsApp with "Pay at pickup/delivery"—there is no online payment gateway required.',
  },
];
