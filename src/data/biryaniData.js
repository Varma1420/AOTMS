export const SCROLL_BEATS = [
  {
    id: 'intro',
    range: [0, 0.15],
    align: 'bottom-center',
    eyebrow: 'AOTMS · SIGNATURE HANDI',
    headline: 'FLAVOUR, REVEALED.',
    subcopy: 'Where tradition becomes an object of desire.',
    isHero: true,
  },
  {
    id: 'reveal',
    range: [0.15, 0.4],
    align: 'left',
    eyebrow: '01 · ANATOMY OF CRAFT',
    headline: 'THE ART WITHIN.',
    subcopy: 'Every ingredient chosen with purpose.',
  },
  {
    id: 'aroma',
    range: [0.4, 0.65],
    align: 'right',
    eyebrow: '02 · DUM PUKHT ALCHEMY',
    headline: 'SLOW-COOKED TO PERFECTION.',
    subcopy: 'Layers of spice, saffron, and patience.',
  },
  {
    id: 'exploded',
    range: [0.65, 0.85],
    align: 'left-top',
    eyebrow: '03 · ARCHITECTURAL PRECISION',
    headline: 'NOTHING IS INCIDENTAL.',
    subcopy: 'Every ingredient has a role. Every layer has a reason.',
    showCallouts: true,
  },
  {
    id: 'reassembly',
    range: [0.85, 1.0],
    align: 'bottom-center',
    eyebrow: '04 · THE FINAL SEAL',
    headline: 'BIRYANI, PERFECTED.',
    subcopy: 'Crafted beyond the ordinary.',
    showCtas: true,
  },
];

export const EXPLODED_CALLOUTS = [
  { label: 'Porcelain Lid', detail: 'Champagne-gold rim', top: '16%', side: 'right' },
  { label: 'Whole Spices', detail: 'Cardamom · Clove · Star Anise', top: '34%', side: 'right' },
  { label: '24K Gold & Saffron', detail: 'Pampore threads', top: '44%', side: 'left' },
  { label: 'Marinated Meat & Egg', detail: '18-hour slow-braised', top: '52%', side: 'right' },
  { label: 'Mint & Coriander', detail: 'Hand-picked harvest', top: '58%', side: 'left' },
  { label: 'Aged Basmati', detail: '24-month extra-long grain', top: '71%', side: 'left' },
  { label: 'Heirloom Raita', detail: 'Roasted cumin & mint', top: '72%', side: 'right' },
];

export const INGREDIENT_LAYERS = [
  {
    order: '01',
    name: 'Porcelain Lid & Steam Seal',
    origin: 'Hand-Glazed Fine Porcelain',
    accent: 'gold',
    description:
      'Finished with a brushed champagne-gold rim, our bespoke dome traps rising aromatic steam until the exact moment of presentation.',
  },
  {
    order: '02',
    name: 'Edible Gold Leaf & Fresh Herbs',
    origin: '24K Vark · Garden Mint & Coriander',
    accent: 'mint',
    description:
      'Delicate ribbons of pure edible gold leaf rest beside bruised sweet mint and tender cilantro leaves for cooling aromatic lift.',
  },
  {
    order: '03',
    name: 'Caramelized Birista Onions',
    origin: 'Slow-Crisped Red Shallots',
    accent: 'gold',
    description:
      'Hand-sliced paper-thin and cooked over gentle heat until deep mahogany, imparting sweet umami warmth through every spoonful.',
  },
  {
    order: '04',
    name: 'Farm-Fresh Halved Egg',
    origin: 'Pasture-Raised · Soft-Set Yolk',
    accent: 'gold',
    description:
      'Steamed to a velvety golden center and cleanly halved to crown the spiced rice.',
  },
  {
    order: '05',
    name: 'Tender Marinated Meat',
    origin: '18-Hour Yoghurt & Saffron Cure',
    accent: 'spice',
    description:
      'Prime cuts steeped overnight in strained dahi, toasted mace, and crushed ginger, then slow-braised until fork-tender.',
  },
  {
    order: '06',
    name: 'Layered Saffron Basmati',
    origin: 'Aged Himalayan Foothill Grain',
    accent: 'gold',
    description:
      'Two-year aged extra-long basmati, parboiled in whole-spice stock and tinted in alternating ivory and Kashmiri saffron-milk ribbons.',
  },
  {
    order: '07',
    name: 'Whole Roasted Spices',
    origin: 'Malabar · Idukki · Kashmiri Saffron',
    accent: 'spice',
    description:
      'Green cardamom pods, Zanzibar cloves, Cassia bark, and eight-pointed star anise bloomed in clarified grass-fed ghee.',
  },
  {
    order: '08',
    name: 'Burhani Raita & Lemon Wedge',
    origin: 'Hand-Churned Cultured Curd',
    accent: 'mint',
    description:
      'Silky chilled yoghurt whisked with roasted jeera, black salt, and fresh coriander, paired with a bright citrus finish.',
  },
  {
    order: '09',
    name: 'The Royal Handi',
    origin: 'Heirloom Tableware Vessel',
    accent: 'gold',
    description:
      'Double-handled ivory porcelain etched with muted filigree—engineered to retain gentle warmth from our kitchen to your table.',
  },
];

export const CRAFT_PILLARS = [
  {
    number: '18h',
    title: 'Overnight Spice Alchemy',
    body: 'Every cut rests eighteen hours in strained yoghurt, saffron infusion, and freshly stone-ground garam masala so flavour penetrates to the bone.',
  },
  {
    number: '24m',
    title: 'Two-Year Aged Basmati',
    body: 'We source exclusively twenty-four-month aged grains from the Himalayan foothills, yielding slender, fragrant, non-clumping rice that elongates threefold.',
  },
  {
    number: '55m',
    title: 'Sealed Dum Maturation',
    body: 'Each porcelain handi is sealed and finished over gentle radiant embers, allowing saffron steam, ghee, and spice vapours to marry in silence.',
  },
];

export const MENU_CATEGORIES = [
  'All',
  'Biryani',
  'Starters',
  'Main Course',
  'Breads',
  'Combos',
  'Desserts',
  'Drinks',
];

export const MENU_ITEMS = [
  // 1. Biryani — 8 Items
  {
    id: 'signature-chicken-biryani',
    category: 'Biryani',
    name: 'Signature Chicken Biryani',
    price: 249,
    diet: 'non-veg',
    image: '/images/menu/signature-chicken-biryani.webp',
    description:
      'Slow-cooked Hyderabadi chicken layered with aged saffron basmati, caramelized birista, fresh mint, and aromatic dum masala.',
  },
  {
    id: 'royal-mutton-biryani',
    category: 'Biryani',
    name: 'Royal Mutton Biryani',
    price: 329,
    diet: 'non-veg',
    image: '/images/menu/royal-mutton-biryani.webp',
    description:
      'Succulent tender bone-in goat cuts braised overnight in royal spices and sealed under fragrant saffron-infused long-grain basmati.',
  },
  {
    id: 'special-veg-biryani',
    category: 'Biryani',
    name: 'Special Veg Biryani',
    price: 199,
    diet: 'veg',
    image: '/images/menu/special-veg-biryani.webp',
    description:
      'Garden-fresh seasonal vegetables simmered in whole-spice stock, layered with saffron basmati, roasted cashews, and crispy shallots.',
  },
  {
    id: 'egg-biryani',
    category: 'Biryani',
    name: 'Egg Biryani',
    price: 179,
    diet: 'non-veg',
    image: '/images/menu/egg-biryani.webp',
    description:
      'Spiced farm eggs seared in ghee and folded into fragrant dum-cooked basmati rice with mint, coriander, and toasted whole spices.',
  },
  {
    id: 'prawns-biryani',
    category: 'Biryani',
    name: 'Prawns Biryani',
    price: 299,
    diet: 'non-veg',
    image: '/images/menu/prawns-biryani.webp',
    description:
      'Juicy coastal prawns marinated in coastal spices and steamed gently with saffron basmati, curry leaves, and caramelized onions.',
  },
  {
    id: 'fish-biryani',
    category: 'Biryani',
    name: 'Fish Biryani',
    price: 279,
    diet: 'non-veg',
    image: '/images/menu/fish-biryani.webp',
    description:
      'Pan-seared boneless fish fillets layered delicately into spiced saffron basmati rice finished with lime zest and fresh herbs.',
  },
  {
    id: 'paneer-biryani',
    category: 'Biryani',
    name: 'Paneer Biryani',
    price: 219,
    diet: 'veg',
    image: '/images/menu/paneer-biryani.webp',
    description:
      'Soft malai paneer cubes marinated in creamy saffron-cardamom spices and slow-steamed beneath fluffy basmati ribbons.',
  },
  {
    id: 'chicken-family-pack',
    category: 'Biryani',
    name: 'Chicken Family Pack',
    price: 599,
    diet: 'non-veg',
    image: '/images/menu/chicken-family-pack.webp',
    description:
      'Generous royal handi portion serving 4–5 guests with extra tender chicken pieces, saffron rice, mirchi ka salan, and raita.',
  },

  // 2. Starters — 6 Items
  {
    id: 'chicken-65',
    category: 'Starters',
    name: 'Chicken 65',
    price: 189,
    diet: 'non-veg',
    image: '/images/menu/chicken-65.webp',
    description:
      'Crisp boneless chicken morsels tempered with fiery red chilies, garlic, yoghurt glaze, and crackled curry leaves.',
  },
  {
    id: 'chicken-tikka',
    category: 'Starters',
    name: 'Chicken Tikka',
    price: 229,
    diet: 'non-veg',
    image: '/images/menu/chicken-tikka.webp',
    description:
      'Char-grilled tandoori chicken fillets marinated in hung curd, Kashmiri chili, and smoked kasuri methi, served with mint chutney.',
  },
  {
    id: 'chicken-lollipop',
    category: 'Starters',
    name: 'Chicken Lollipop',
    price: 219,
    diet: 'non-veg',
    image: '/images/menu/chicken-lollipop.webp',
    description:
      'Crispy frenched chicken drumettes tossed in an aromatic spiced Indo-royal garlic reduction.',
  },
  {
    id: 'apollo-fish',
    category: 'Starters',
    name: 'Apollo Fish',
    price: 249,
    diet: 'non-veg',
    image: '/images/menu/apollo-fish.webp',
    description:
      'Hyderabadi-style crisp fish strips glazed with tangy green chili, ginger, curry leaf, and roasted cumin tempering.',
  },
  {
    id: 'paneer-65',
    category: 'Starters',
    name: 'Paneer 65',
    price: 179,
    diet: 'veg',
    image: '/images/menu/paneer-65.webp',
    description:
      'Golden-crusted cottage cheese cubes tossed with curry leaves, crushed peppercorns, garlic, and spiced yoghurt.',
  },
  {
    id: 'gobi-65',
    category: 'Starters',
    name: 'Gobi 65',
    price: 149,
    diet: 'veg',
    image: '/images/menu/gobi-65.webp',
    description:
      'Crisp cauliflower florets glazed in a vibrant South-Indian spice tadka with fried curry leaves and green chilies.',
  },

  // 3. Main Course — 5 Items
  {
    id: 'butter-chicken',
    category: 'Main Course',
    name: 'Butter Chicken',
    price: 279,
    diet: 'non-veg',
    image: '/images/menu/butter-chicken.webp',
    description:
      'Charred tandoori chicken simmered in a velvety heirloom tomato-cashew makhani gravy finished with white butter and cream.',
  },
  {
    id: 'kadai-chicken',
    category: 'Main Course',
    name: 'Kadai Chicken',
    price: 269,
    diet: 'non-veg',
    image: '/images/menu/kadai-chicken.webp',
    description:
      'Succulent chicken cooked in an iron kadai with crushed coriander seeds, bell peppers, charred onions, and ginger juliennes.',
  },
  {
    id: 'andhra-chicken-curry',
    category: 'Main Course',
    name: 'Andhra Chicken Curry',
    price: 259,
    diet: 'non-veg',
    image: '/images/menu/andhra-chicken-curry.webp',
    description:
      'Bold coastal-style slow-simmered chicken curry enriched with roasted Guntur chilies, curry leaves, and ground spices.',
  },
  {
    id: 'paneer-butter-masala',
    category: 'Main Course',
    name: 'Paneer Butter Masala',
    price: 219,
    diet: 'veg',
    image: '/images/menu/paneer-butter-masala.webp',
    description:
      'Velvety tomato-and-butter gravy enveloping soft cottage cheese cubes, perfumed with toasted fenugreek leaves.',
  },
  {
    id: 'dal-tadka',
    category: 'Main Course',
    name: 'Dal Tadka',
    price: 149,
    diet: 'veg',
    image: '/images/menu/dal-tadka.webp',
    description:
      'Slow-simmered yellow lentils tempered tableside with clarified ghee, cumin, roasted garlic, and whole red chilies.',
  },

  // 4. Breads — 4 Items
  {
    id: 'butter-naan',
    category: 'Breads',
    name: 'Butter Naan',
    price: 49,
    diet: 'veg',
    image: '/images/menu/butter-naan.webp',
    description:
      'Pillowy clay-oven flatbread blistered to golden perfection and generously brushed with melted salted butter.',
  },
  {
    id: 'garlic-naan',
    category: 'Breads',
    name: 'Garlic Naan',
    price: 59,
    diet: 'veg',
    image: '/images/menu/garlic-naan.webp',
    description:
      'Artisanal tandoor-baked naan topped with roasted minced garlic, fresh coriander leaves, and warm ghee.',
  },
  {
    id: 'tandoori-roti',
    category: 'Breads',
    name: 'Tandoori Roti',
    price: 29,
    diet: 'veg',
    image: '/images/menu/tandoori-roti.webp',
    description:
      'Crisp whole-wheat flatbread baked against charcoal-fired clay walls for authentic smoky warmth.',
  },
  {
    id: 'pulka',
    category: 'Breads',
    name: 'Pulka',
    price: 20,
    diet: 'veg',
    image: '/images/menu/pulka.webp',
    description:
      'Light, flame-puffed whole-wheat flatbread served soft and oil-free—ideal alongside rich curries.',
  },

  // 5. Combos — 4 Items
  {
    id: 'chicken-biryani-combo',
    category: 'Combos',
    name: 'Chicken Biryani Combo',
    price: 299,
    diet: 'non-veg',
    image: '/images/menu/chicken-biryani-combo.webp',
    description:
      'Signature Chicken Biryani paired with crisp Chicken 65 bites, chilled burhani raita, salan, and a refreshing drink.',
  },
  {
    id: 'mutton-biryani-combo',
    category: 'Combos',
    name: 'Mutton Biryani Combo',
    price: 379,
    diet: 'non-veg',
    image: '/images/menu/mutton-biryani-combo.webp',
    description:
      'Royal Mutton Biryani served with tender starter bites, rich mirchi ka salan, raita, and a chilled beverage.',
  },
  {
    id: 'veg-biryani-combo',
    category: 'Combos',
    name: 'Veg Biryani Combo',
    price: 249,
    diet: 'veg',
    image: '/images/menu/veg-biryani-combo.webp',
    description:
      'Special Veg Biryani accompanied by crispy Paneer 65, roasted-cumin raita, gravy, and a sweet finish.',
  },
  {
    id: 'family-biryani-feast',
    category: 'Combos',
    name: 'Family Biryani Feast',
    price: 799,
    diet: 'non-veg',
    image: '/images/menu/family-biryani-feast.webp',
    description:
      'Complete royal celebration for four: Family Biryani Handi, Chicken 65 platter, Butter Naans, Gulab Jamun, and drinks.',
  },

  // 6. Desserts — 4 Items
  {
    id: 'gulab-jamun',
    category: 'Desserts',
    name: 'Gulab Jamun',
    price: 79,
    diet: 'veg',
    image: '/images/menu/gulab-jamun.webp',
    description:
      'Melt-in-the-mouth khoya dumplings soaked in warm rosewater and green cardamom saffron syrup.',
  },
  {
    id: 'double-ka-meetha',
    category: 'Desserts',
    name: 'Double Ka Meetha',
    price: 99,
    diet: 'veg',
    image: '/images/menu/double-ka-meetha.webp',
    description:
      'Traditional Hyderabadi ghee-toasted bread pudding steeped in saffron rabri and crowned with pistachios.',
  },
  {
    id: 'kaju-katli',
    category: 'Desserts',
    name: 'Kaju Katli',
    price: 129,
    diet: 'veg',
    image: '/images/menu/kaju-katli.webp',
    description:
      'Silky diamond-cut cashew fudge crafted from slow-ground Goa cashews and adorned with delicate edible silver vark.',
  },
  {
    id: 'rasmalai',
    category: 'Desserts',
    name: 'Rasmalai',
    price: 109,
    diet: 'veg',
    image: '/images/menu/rasmalai.webp',
    description:
      'Feather-light paneer discs poached in chilled saffron-pistachio milk delicately scented with cardamom.',
  },

  // 7. Drinks — 6 Items
  {
    id: 'mango-lassi',
    category: 'Drinks',
    name: 'Mango Lassi',
    price: 99,
    diet: 'veg',
    image: '/images/menu/mango-lassi.webp',
    description:
      'Velvety cultured curd blended with ripe Alphonso mango pulp, a hint of cardamom, and crushed pistachios.',
  },
  {
    id: 'sweet-lassi',
    category: 'Drinks',
    name: 'Sweet Lassi',
    price: 79,
    diet: 'veg',
    image: '/images/menu/sweet-lassi.webp',
    description:
      'Classic hand-churned chilled sweet yoghurt finished with a whisper of rosewater and malai.',
  },
  {
    id: 'masala-buttermilk',
    category: 'Drinks',
    name: 'Masala Buttermilk',
    price: 49,
    diet: 'veg',
    image: '/images/menu/masala-buttermilk.webp',
    description:
      'Refreshing spiced chaas whisked with roasted cumin, fresh ginger, black salt, coriander, and curry leaves.',
  },
  {
    id: 'badam-milk',
    category: 'Drinks',
    name: 'Badam Milk',
    price: 99,
    diet: 'veg',
    image: '/images/menu/badam-milk.webp',
    description:
      'Rich slow-simmered almond milk infused with Kashmiri saffron strands, nutmeg, and slivered pistachios.',
  },
  {
    id: 'fresh-lime-soda',
    category: 'Drinks',
    name: 'Fresh Lime Soda',
    price: 69,
    diet: 'veg',
    image: '/images/menu/fresh-lime-soda.webp',
    description:
      'Sparkling chilled citrus refresher crafted with freshly squeezed kagzi lime, mint leaves, and sweet-salted balance.',
  },
  {
    id: 'soft-drink',
    category: 'Drinks',
    name: 'Soft Drink',
    price: 49,
    diet: 'veg',
    image: '/images/menu/soft-drink.webp',
    description:
      'Chilled classic sparkling beverage served over crystal ice with a fresh lemon twist.',
  },
];
