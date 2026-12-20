import { siteConfig } from './siteConfig';

/**
 * HOW Cafe — Exact real menu data.
 * Do NOT add, remove, or rename items or change prices.
 * Only obvious spelling fixes are applied (Blueberry, Blackcurrant, KitKat, Fiery).
 */

export const MENU_CATEGORIES = [
  { id: 'sandwich', name: 'Sandwich', nameHi: 'सैंडविच', icon: 'sandwich', image: siteConfig.images.burgerFries, imgPos: 'left center' },
  { id: 'burger', name: 'Burger', nameHi: 'बर्गर', icon: 'burger', image: siteConfig.images.burgerFries, imgPos: '65% center' },
  { id: 'fries', name: 'Fries', nameHi: 'फ्राइज़', icon: 'fries', image: siteConfig.images.burgerFries, imgPos: '20% 60%' },
  { id: 'maggie', name: 'Maggie', nameHi: 'मैगी', icon: 'noodles', image: siteConfig.images.pastaGarlic, imgPos: 'center' },
  { id: 'hot-coffee', name: 'Hot Coffee', nameHi: 'हॉट कॉफ़ी', icon: 'coffee', image: siteConfig.images.hero, imgPos: '42% 85%' },
  { id: 'hot-chocolate', name: 'Hot Chocolate', nameHi: 'हॉट चॉकलेट', icon: 'cocoa', image: siteConfig.images.drinks, imgPos: 'center' },
  { id: 'mojito', name: 'Mojito (Drinks)', nameHi: 'मॉजिटो (ड्रिंक्स)', icon: 'mojito', image: siteConfig.images.drinks, imgPos: '88% center' },
  { id: 'shakes', name: 'Shakes', nameHi: 'शेक्स', icon: 'shake', image: siteConfig.images.drinks, imgPos: '50% center' },
  { id: 'cold-coffee', name: 'Cold Coffee', nameHi: 'कोल्ड कॉफ़ी', icon: 'coldcoffee', image: siteConfig.images.drinks, imgPos: '15% center' },
  { id: 'cold-drinks', name: 'Cold Drinks', nameHi: 'कोल्ड ड्रिंक्स (350ml)', icon: 'bottle', image: siteConfig.images.drinks, imgPos: '82% center', note: '350 ml bottles' },
  { id: 'chinese', name: 'Chinese', nameHi: 'चाइनीज़', icon: 'chinese', image: siteConfig.images.momos, imgPos: 'center' },
  { id: 'momo', name: 'Momo', nameHi: 'मोमोज़', icon: 'momo', image: siteConfig.images.momos, imgPos: 'center', note: 'Veg / Paneer & Corn' },
  { id: 'brownie', name: 'Brownie', nameHi: 'ब्राउनी', icon: 'brownie', image: siteConfig.images.pizzaBrownie, imgPos: '88% 60%' },
  { id: 'quesadilla', name: 'Quesadilla', nameHi: 'केसाडिया', icon: 'wrap', image: siteConfig.images.burgerFries, imgPos: 'center' },
  { id: 'wrap', name: 'Wrap', nameHi: 'रैप', icon: 'wrap', image: siteConfig.images.burgerFries, imgPos: '60% center' },
  { id: 'pizza', name: 'Pizza', nameHi: 'पिज़्ज़ा', icon: 'pizza', image: siteConfig.images.pizzaBrownie, imgPos: '20% 62%' },
  { id: 'pasta', name: 'Pasta', nameHi: 'पास्ता', icon: 'pasta', image: siteConfig.images.pastaGarlic, imgPos: '38% center' },
  { id: 'nachos', name: 'Nachos', nameHi: 'नाचोज़', icon: 'nachos', image: siteConfig.images.pizzaBrownie, imgPos: '25% 55%' },
  { id: 'garlic-bread', name: 'Garlic Bread', nameHi: 'गार्लिक ब्रेड', icon: 'bread', image: siteConfig.images.pastaGarlic, imgPos: '92% 65%' },
];

export const INITIAL_MENU_ITEMS = [
  // SANDWICH
  { id: 'sw-1', category: 'sandwich', name: 'Paneer Taka-Tak Sandwich', price: 130, description: 'Freshly toasted vegetarian sandwich from our kitchen.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sw-2', category: 'sandwich', name: 'Makhani Cheese Sandwich', price: 130, description: 'Rich, comforting vegetarian sandwich toasted warm.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sw-3', category: 'sandwich', name: 'Veggies Grill Sandwich', price: 130, description: 'Classic grilled vegetarian sandwich made to order.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sw-4', category: 'sandwich', name: 'Corn & Cheese Sandwich', price: 130, description: 'Warm toasted sandwich with sweet corn and cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sw-5', category: 'sandwich', name: 'Chilly Chatpata Sandwich', price: 130, description: 'Zesty, spicy grilled vegetarian sandwich.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'sw-6', category: 'sandwich', name: 'Paneer Special Sandwich', price: 130, description: 'House-style grilled paneer sandwich.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sw-7', category: 'sandwich', name: 'Pizza Sandwich Toast', price: 130, description: 'Baked sandwich toast with a pizza-style finish.', tags: [], isSpicy: false, isVeg: true },

  // BURGER
  { id: 'bg-1', category: 'burger', name: 'Veg Burger', price: 80, description: 'Classic vegetarian burger served fresh and warm.', tags: [], isSpicy: false, isVeg: true },
  { id: 'bg-2', category: 'burger', name: 'Veg Cheese Burger', price: 100, description: 'Classic vegetarian burger finished with cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'bg-3', category: 'burger', name: 'Burger Bomb', price: 90, description: 'Hearty vegetarian burger packed with bold flavour.', tags: [], isSpicy: false, isVeg: true },
  { id: 'bg-4', category: 'burger', name: 'Kurkure Burger', price: 120, description: 'Extra-crunchy vegetarian burger served warm.', tags: [], isSpicy: false, isVeg: true },
  { id: 'bg-5', category: 'burger', name: 'American Cheese Burger', price: 120, description: 'Melted cheese vegetarian burger, cafe-style.', tags: [], isSpicy: false, isVeg: true },
  { id: 'bg-6', category: 'burger', name: 'Double Cheese Double Tikki', price: 130, description: 'Stacked double-patty, double-cheese vegetarian burger.', tags: [], isSpicy: false, isVeg: true },
  { id: 'bg-7', category: 'burger', name: "How's Special Burger", price: 130, description: 'Our signature house burger crafted for big cravings.', tags: ["How's Special"], isSpicy: false, isVeg: true },

  // FRIES
  { id: 'fr-1', category: 'fries', name: 'Baked Cheese Fries', price: 160, description: 'Oven-baked crispy fries finished with melted cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'fr-2', category: 'fries', name: 'Loaded Fries', price: 140, description: 'Shareable bowl of loaded golden fries.', tags: [], isSpicy: false, isVeg: true },
  { id: 'fr-3', category: 'fries', name: 'Peri Peri Fries', price: 120, description: 'Crispy fries tossed with fiery peri peri seasoning.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'fr-4', category: 'fries', name: 'French Fries', price: 120, description: 'Classic salted golden fries served hot.', tags: [], isSpicy: false, isVeg: true },

  // MAGGIE
  { id: 'mg-1', category: 'maggie', name: 'Corn & Cheese', price: 110, description: 'Comforting hot Maggie with corn and cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mg-2', category: 'maggie', name: 'Veg Special', price: 110, description: 'Classic cafe-style vegetable Maggie.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mg-3', category: 'maggie', name: 'Double Masala Maggie', price: 110, description: 'Bold, spicy masala Maggie cooked hot.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'mg-4', category: 'maggie', name: 'Butter & Cheese', price: 110, description: 'Rich butter and cheese Maggie served steaming.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mg-5', category: 'maggie', name: "How's Special Maggie", price: 130, description: 'Our signature house-style Maggie bowl.', tags: ["How's Special"], isSpicy: false, isVeg: true },

  // HOT COFFEE
  { id: 'hc-1', category: 'hot-coffee', name: 'Classic Coffee', price: 60, description: 'Freshly brewed warm classic cafe coffee.', tags: [], isSpicy: false, isVeg: true },
  { id: 'hc-2', category: 'hot-coffee', name: 'Hazelnut Coffee', price: 60, description: 'Warm coffee with a smooth hazelnut finish.', tags: [], isSpicy: false, isVeg: true },
  { id: 'hc-3', category: 'hot-coffee', name: 'Caramel Coffee', price: 60, description: 'Comforting hot coffee with sweet caramel notes.', tags: [], isSpicy: false, isVeg: true },
  { id: 'hc-4', category: 'hot-coffee', name: 'Coco Coffee', price: 60, description: 'Warm coffee blended with rich cocoa notes.', tags: [], isSpicy: false, isVeg: true },

  // HOT CHOCOLATE
  { id: 'ch-1', category: 'hot-chocolate', name: 'Hot Chocolate', price: 100, description: 'Velvety, comforting cup of warm hot chocolate.', tags: [], isSpicy: false, isVeg: true },

  // MOJITO (DRINKS)
  { id: 'mj-1', category: 'mojito', name: 'Lemon Ice Tea', price: 99, description: 'Chilled citrus iced tea poured over ice.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mj-2', category: 'mojito', name: 'Peach Ice Tea', price: 99, description: 'Refreshing chilled peach-flavoured iced tea.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mj-3', category: 'mojito', name: 'Blueberry Mojito', price: 110, description: 'Sparkling chilled blueberry refresher.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mj-4', category: 'mojito', name: 'Blackcurrant Mojito', price: 110, description: 'Cool sparkling blackcurrant cooler.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mj-5', category: 'mojito', name: 'Kiwi Mojito', price: 110, description: 'Bright and tangy chilled kiwi refresher.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mj-6', category: 'mojito', name: 'Blood Orange Mojito', price: 110, description: 'Crisp citrus blood orange sparkling mocktail.', tags: [], isSpicy: false, isVeg: true },
  { id: 'mj-7', category: 'mojito', name: 'Virgin Mojito', price: 110, description: 'Classic cool sparkling mint-lime cooler.', tags: [], isSpicy: false, isVeg: true },

  // SHAKES
  { id: 'sh-1', category: 'shakes', name: 'Chocolate Brownie', price: 130, description: 'Thick, indulgent chocolate brownie shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-2', category: 'shakes', name: 'Chocolate Oreo', price: 120, description: 'Creamy chilled chocolate cookie shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-3', category: 'shakes', name: 'Chocolate Caramel', price: 130, description: 'Rich chocolate and caramel blended thick.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-4', category: 'shakes', name: 'KitKat Shake', price: 130, description: 'Chilled, crunchy chocolate wafer shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-5', category: 'shakes', name: 'Strawberry Shake', price: 120, description: 'Sweet, creamy classic strawberry shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-6', category: 'shakes', name: 'Pineapple Shake', price: 130, description: 'Tropical chilled pineapple shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-7', category: 'shakes', name: 'Vanilla Shake', price: 130, description: 'Smooth, classic chilled vanilla shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-8', category: 'shakes', name: 'Hazelnut Shake', price: 130, description: 'Nutty, velvety chilled hazelnut shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-9', category: 'shakes', name: 'Blueberry Shake', price: 120, description: 'Creamy, chilled berry shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-10', category: 'shakes', name: 'Blackcurrant Shake', price: 130, description: 'Smooth chilled blackcurrant shake.', tags: [], isSpicy: false, isVeg: true },
  { id: 'sh-11', category: 'shakes', name: 'Butterscotch Shake', price: 130, description: 'Classic sweet butterscotch thick shake.', tags: [], isSpicy: false, isVeg: true },

  // COLD COFFEE
  { id: 'cc-1', category: 'cold-coffee', name: 'Classic Cold Coffee', price: 120, description: 'Frothy, chilled cafe-style cold coffee.', tags: [], isSpicy: false, isVeg: true },
  { id: 'cc-2', category: 'cold-coffee', name: 'Hazelnut Cold Coffee', price: 120, description: 'Chilled cold coffee with hazelnut flavour.', tags: [], isSpicy: false, isVeg: true },
  { id: 'cc-3', category: 'cold-coffee', name: 'Caramel Cold Coffee', price: 120, description: 'Smooth iced cold coffee with caramel.', tags: [], isSpicy: false, isVeg: true },
  { id: 'cc-4', category: 'cold-coffee', name: 'Coco Cold Coffee', price: 120, description: 'Chilled coffee blended with cocoa notes.', tags: [], isSpicy: false, isVeg: true },
  { id: 'cc-5', category: 'cold-coffee', name: 'KitKat Cold Coffee', price: 130, description: 'Cold coffee blended with crunchy wafer treat.', tags: [], isSpicy: false, isVeg: true },
  { id: 'cc-6', category: 'cold-coffee', name: 'Oreo Cold Coffee', price: 130, description: 'Thick iced cold coffee with cookie crunch.', tags: [], isSpicy: false, isVeg: true },

  // COLD DRINKS 350ML
  { id: 'cd-1', category: 'cold-drinks', name: 'Coke', price: 69, description: '350 ml chilled bottle.', unit: '350 ml bottle', tags: [], isSpicy: false, isVeg: true },
  { id: 'cd-2', category: 'cold-drinks', name: 'Sprite', price: 69, description: '350 ml chilled bottle.', unit: '350 ml bottle', tags: [], isSpicy: false, isVeg: true },
  { id: 'cd-3', category: 'cold-drinks', name: 'Pepsi', price: 69, description: '350 ml chilled bottle.', unit: '350 ml bottle', tags: [], isSpicy: false, isVeg: true },

  // CHINESE
  { id: 'cn-1', category: 'chinese', name: 'Honey Chilli Potato', price: 140, description: 'Crispy potatoes in a sweet and spicy glaze.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'cn-2', category: 'chinese', name: 'Chilli Potato', price: 140, description: 'Crispy potatoes tossed in a spicy sauce.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'cn-3', category: 'chinese', name: 'Chilli Paneer', price: 150, description: 'Paneer tossed in a bold spicy Chinese sauce.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'cn-4', category: 'chinese', name: 'Chilli Paneer Dry', price: 180, description: 'Dry-tossed spicy paneer starter.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'cn-5', category: 'chinese', name: 'Hakka Noodles', price: 140, description: 'Wok-tossed vegetarian Hakka noodles.', tags: [], isSpicy: false, isVeg: true },
  { id: 'cn-6', category: 'chinese', name: 'Veg Noodles', price: 130, description: 'Classic stir-fried vegetarian noodles.', tags: [], isSpicy: false, isVeg: true },
  { id: 'cn-7', category: 'chinese', name: 'Schezwaan Noodles', price: 140, description: 'Spicy Schezwaan-style wok-tossed noodles.', tags: ['Spicy'], isSpicy: true, isVeg: true },

  // MOMO (Veg / Paneer & Corn)
  {
    id: 'mm-1',
    category: 'momo',
    name: 'Kurkure Momo',
    price: 110,
    variants: [
      { label: 'Veg', price: 110 },
      { label: 'Paneer & Corn', price: 130 },
    ],
    description: 'Crispy coated momos served hot.',
    tags: [],
    isSpicy: false,
    isVeg: true,
  },
  {
    id: 'mm-2',
    category: 'momo',
    name: 'Steam Momo',
    price: 90,
    variants: [
      { label: 'Veg', price: 90 },
      { label: 'Paneer & Corn', price: 110 },
    ],
    description: 'Soft steamed momos served fresh.',
    tags: [],
    isSpicy: false,
    isVeg: true,
  },
  {
    id: 'mm-3',
    category: 'momo',
    name: 'Pizza Baked Momo',
    price: 140,
    variants: [
      { label: 'Veg', price: 140 },
      { label: 'Paneer & Corn', price: 150 },
    ],
    description: 'Oven-baked momos with a pizza-style finish.',
    tags: [],
    isSpicy: false,
    isVeg: true,
  },
  {
    id: 'mm-4',
    category: 'momo',
    name: 'Makhani Momo',
    price: 130,
    variants: [
      { label: 'Veg', price: 130 },
      { label: 'Paneer & Corn', price: 150 },
    ],
    description: 'Momos finished in a rich makhani-style sauce.',
    tags: [],
    isSpicy: false,
    isVeg: true,
  },
  {
    id: 'mm-5',
    category: 'momo',
    name: 'Red Sauce Momo',
    price: 120,
    variants: [
      { label: 'Veg', price: 120 },
      { label: 'Paneer & Corn', price: 130 },
    ],
    description: 'Momos tossed in a tangy red sauce.',
    tags: [],
    isSpicy: false,
    isVeg: true,
  },
  {
    id: 'mm-6',
    category: 'momo',
    name: 'Marinated Momo',
    price: 130,
    variants: [
      { label: 'Veg', price: 130 },
      { label: 'Paneer & Corn', price: 150 },
    ],
    description: 'Flavourful marinated momos served warm.',
    tags: [],
    isSpicy: false,
    isVeg: true,
  },

  // BROWNIE
  { id: 'br-1', category: 'brownie', name: 'Sizzler Brownie', price: 140, description: 'Warm chocolate brownie served sizzling.', tags: [], isSpicy: false, isVeg: true },
  { id: 'br-2', category: 'brownie', name: 'Brownie Fudge', price: 140, description: 'Rich fudgy chocolate brownie dessert.', tags: [], isSpicy: false, isVeg: true },
  { id: 'br-3', category: 'brownie', name: 'Nutella Brownie', price: 160, description: 'Warm chocolate brownie finished with Nutella.', tags: [], isSpicy: false, isVeg: true },

  // QUESADILLA
  { id: 'qs-1', category: 'quesadilla', name: 'Cheese Quesadilla', price: 140, description: 'Toasted tortilla folded with melted cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'qs-2', category: 'quesadilla', name: 'Masala Quesadilla', price: 130, description: 'Spiced masala-style toasted vegetarian quesadilla.', tags: ['Spicy'], isSpicy: true, isVeg: true },
  { id: 'qs-3', category: 'quesadilla', name: 'Fiery Quesadilla', price: 130, description: 'Hot and spicy toasted vegetarian quesadilla.', tags: ['Spicy'], isSpicy: true, isVeg: true },

  // WRAP
  { id: 'wr-1', category: 'wrap', name: 'Shami Wrap', price: 140, description: 'Warm vegetarian shami wrap rolled fresh.', tags: [], isSpicy: false, isVeg: true },
  { id: 'wr-2', category: 'wrap', name: 'Kurkure Wrap', price: 130, description: 'Crunchy vegetarian wrap made to order.', tags: [], isSpicy: false, isVeg: true },
  { id: 'wr-3', category: 'wrap', name: 'Paneer Wrap', price: 130, description: 'Soft wrap filled with savoury paneer.', tags: [], isSpicy: false, isVeg: true },
  { id: 'wr-4', category: 'wrap', name: 'Aloo Patty Wrap', price: 120, description: 'Warm wrap with a crisp vegetarian potato patty.', tags: [], isSpicy: false, isVeg: true },

  // PIZZA
  { id: 'pz-1', category: 'pizza', name: 'Onion & Corn Pizza', price: 160, description: 'Freshly baked vegetarian pizza with onion and corn.', tags: [], isSpicy: false, isVeg: true },
  { id: 'pz-2', category: 'pizza', name: 'Farm House Pizza', price: 180, description: 'Oven-baked classic farmhouse vegetarian pizza.', tags: [], isSpicy: false, isVeg: true },
  { id: 'pz-3', category: 'pizza', name: 'Cheese Corn Pizza', price: 170, description: 'Cheesy vegetarian pizza topped with sweet corn.', tags: [], isSpicy: false, isVeg: true },
  { id: 'pz-4', category: 'pizza', name: 'The Makhani Pizza', price: 170, description: 'Vegetarian pizza with a rich makhani-style base.', tags: [], isSpicy: false, isVeg: true },
  { id: 'pz-5', category: 'pizza', name: 'Tandoori Paneer Pizza', price: 200, description: 'Freshly baked pizza topped with tandoori paneer.', tags: [], isSpicy: false, isVeg: true },
  { id: 'pz-6', category: 'pizza', name: 'Cheese Loaded Pizza', price: 200, description: 'Extra-cheesy vegetarian pizza baked golden.', tags: [], isSpicy: false, isVeg: true },
  { id: 'pz-7', category: 'pizza', name: "How's Special Pizza", price: 230, description: 'Our signature house pizza made for sharing.', tags: ["How's Special"], isSpicy: false, isVeg: true },

  // PASTA
  { id: 'ps-1', category: 'pasta', name: 'White Sauce Pasta', price: 150, description: 'Creamy white sauce vegetarian pasta.', tags: ['Guest favourite'], isSpicy: false, isVeg: true },
  { id: 'ps-2', category: 'pasta', name: 'Red Sauce Pasta', price: 150, description: 'Tangy red sauce vegetarian pasta.', tags: ['Guest favourite'], isSpicy: false, isVeg: true },
  { id: 'ps-3', category: 'pasta', name: 'Mix Sauce Pasta', price: 160, description: 'Balanced pink mix-sauce vegetarian pasta.', tags: ['Guest favourite'], isSpicy: false, isVeg: true },
  { id: 'ps-4', category: 'pasta', name: 'White Exotic Pasta', price: 180, description: 'Rich creamy white sauce exotic pasta.', tags: [], isSpicy: false, isVeg: true },
  { id: 'ps-5', category: 'pasta', name: 'Red Exotic Pasta', price: 180, description: 'Bold red sauce exotic vegetarian pasta.', tags: [], isSpicy: false, isVeg: true },
  { id: 'ps-6', category: 'pasta', name: 'Mac & Cheese Pasta', price: 180, description: 'Comforting baked-style cheesy macaroni.', tags: [], isSpicy: false, isVeg: true },
  { id: 'ps-7', category: 'pasta', name: 'Makhani Baked Pasta', price: 200, description: 'Oven-baked makhani-style vegetarian pasta.', tags: [], isSpicy: false, isVeg: true },
  { id: 'ps-8', category: 'pasta', name: 'White Cheese Baked Pasta', price: 220, description: 'Baked white sauce pasta topped with cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'ps-9', category: 'pasta', name: 'Red Cheese Baked Pasta', price: 220, description: 'Baked red sauce pasta topped with cheese.', tags: [], isSpicy: false, isVeg: true },

  // NACHOS
  { id: 'nc-1', category: 'nachos', name: 'Mexican Baked Nachos', price: 150, description: 'Oven-baked vegetarian nachos served warm.', tags: [], isSpicy: false, isVeg: true },
  { id: 'nc-2', category: 'nachos', name: 'Baked Nachos', price: 140, description: 'Crisp baked nachos ideal for sharing.', tags: [], isSpicy: false, isVeg: true },
  { id: 'nc-3', category: 'nachos', name: 'Cheese Loaded Nachos', price: 130, description: 'Crispy nachos topped with warm cheese.', tags: [], isSpicy: false, isVeg: true },

  // GARLIC BREAD
  { id: 'gb-1', category: 'garlic-bread', name: 'Classic Garlic Toast', price: 120, description: 'Warm toasted classic garlic bread.', tags: [], isSpicy: false, isVeg: true },
  { id: 'gb-2', category: 'garlic-bread', name: 'Cheese Loaded Garlic Bread', price: 140, description: 'Toasted garlic bread loaded with cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'gb-3', category: 'garlic-bread', name: 'Corn & Cheese Garlic Bread', price: 140, description: 'Garlic bread topped with sweet corn and cheese.', tags: [], isSpicy: false, isVeg: true },
  { id: 'gb-4', category: 'garlic-bread', name: 'Stuffed Garlic Bread', price: 140, description: 'Baked stuffed vegetarian garlic bread.', tags: [], isSpicy: false, isVeg: true },
  { id: 'gb-5', category: 'garlic-bread', name: "How's Special Garlic Bread", price: 150, description: 'Our signature house garlic bread.', tags: ["How's Special"], isSpicy: false, isVeg: true },
];

export const HOWS_SPECIAL_IDS = ['bg-7', 'mg-5', 'pz-7', 'gb-5'];

export const GUEST_FAVOURITE_IDS = [
  'ps-3', // Mix Sauce Pasta
  'ps-1', // White Sauce Pasta
  'ps-2', // Red Sauce Pasta
  'mm-1', // Kurkure Momo
  'cn-1', // Honey Chilli Potato
  'sh-4', // KitKat Shake
  'ch-1', // Hot Chocolate
  'br-2', // Brownie Fudge
];
