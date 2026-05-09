const parseSizes = (str) =>
  str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => Number(s));

const fallbackProducts = [
  {
    _id: 'shoe-1',
    brand: 'Nike',
    name: 'Urban Sprint Red',
    price: 8999,
    category: 'Lifestyle runner',
    accent: ['#7f1d1d', '#ef4444', '#f5d0d0'],
    heroAccent: ['#7f1d1d', '#ef4444', '#f5d0d0'],
    primaryColorName: 'Red / White',
    sizes: parseSizes('7,8,9,10,11'),
    colors: ['Red', 'White'],
    description: 'Bold red everyday sneaker with clean streetwear styling.',
    features: ['Lightweight upper', 'Foam cushioning', 'Rubber traction sole'],
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D'
  },
  {
    _id: 'shoe-2',
    brand: 'Nike',
    name: 'Street Walk Grey',
    price: 7499,
    category: 'Casual',
    accent: ['#1f2937', '#9ca3af', '#e5e7eb'],
    heroAccent: ['#1f2937', '#9ca3af', '#e5e7eb'],
    primaryColorName: 'Grey / White',
    sizes: parseSizes('6,7,8,9,10'),
    colors: ['Grey', 'White'],
    description: 'Relaxed casual pair made for everyday city walking.',
    features: ['Soft interior', 'Flexible sole', 'Breathable design'],
    image:
      'https://cdn.pixabay.com/photo/2016/11/19/18/06/feet-1840619_1280.jpg'
  },
  {
    _id: 'shoe-3',
    brand: 'Nike',
    name: 'Classic White Ease',
    price: 6999,
    category: 'Casual',
    accent: ['#d1d5db', '#f9fafb', '#9ca3af'],
    heroAccent: ['#d1d5db', '#f9fafb', '#9ca3af'],
    primaryColorName: 'White',
    sizes: parseSizes('7,8,9,10'),
    colors: ['White'],
    description: 'Minimal white sneaker with a clean and versatile silhouette.',
    features: ['Smooth upper', 'Comfort footbed', 'Low-cut profile'],
    image:
      'https://5.imimg.com/data5/SELLER/Default/2022/11/KE/VX/MV/116453489/white-casual-shoes-for-men.jpg'
  },
  {
    _id: 'shoe-4',
    brand: 'Adidas',
    name: 'Motion Knit Runner',
    price: 9599,
    category: 'Running',
    accent: ['#111827', '#f59e0b', '#fde68a'],
    heroAccent: ['#111827', '#f59e0b', '#fde68a'],
    primaryColorName: 'Tan / Black',
    sizes: parseSizes('7,8,9,10,11'),
    colors: ['Tan', 'Black'],
    description: 'Modern sneaker profile with a sporty knit-inspired finish.',
    features: ['Cushioned sole', 'Sock-like feel', 'Daily comfort'],
    image:
      'https://img.magnific.com/free-photo/fashion-shoes-sneakers_1203-7529.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    _id: 'shoe-5',
    brand: 'Adidas',
    name: 'Cloud White Float',
    price: 10499,
    category: 'Lifestyle',
    accent: ['#e5e7eb', '#ffffff', '#9ca3af'],
    heroAccent: ['#e5e7eb', '#ffffff', '#9ca3af'],
    primaryColorName: 'White / Grey',
    sizes: parseSizes('6,7,8,9,10'),
    colors: ['White', 'Grey'],
    description: 'Floating all-white sneaker concept with premium visual appeal.',
    features: ['Padded collar', 'Soft foam base', 'Clean shape'],
    image:
      'https://img.magnific.com/free-psd/floating-white-sneaker-minimalist-shoe-design_191095-80028.jpg?semt=ais_hybrid&w=740&q=80'
  },
  {
    _id: 'shoe-6',
    brand: 'Campus',
    name: 'Funk Black Grey',
    price: 3299,
    category: 'Sneaker',
    accent: ['#111827', '#374151', '#9ca3af'],
    heroAccent: ['#111827', '#374151', '#9ca3af'],
    primaryColorName: 'Black / Dark Grey',
    sizes: parseSizes('6,7,8,9,10'),
    colors: ['Black', 'Dark Grey'],
    description: 'Chunky everyday sneaker with dark contrast styling.',
    features: ['Lace closure', 'Padded tongue', 'Textured outsole'],
    image:
      'https://www.campusshoes.com/cdn/shop/files/FUNK_FUNK_BLK-D.GRAY_07.webp?v=1757585461'
  },
  {
    _id: 'shoe-7',
    brand: 'Calcetto',
    name: 'Court Pro White',
    price: 4199,
    category: 'Court shoe',
    accent: ['#e5e7eb', '#f8fafc', '#6b7280'],
    heroAccent: ['#e5e7eb', '#f8fafc', '#6b7280'],
    primaryColorName: 'White',
    sizes: parseSizes('7,8,9,10,11'),
    colors: ['White'],
    description: 'Classic white court-style sneaker with a sharp clean finish.',
    features: ['Structured build', 'Comfort insole', 'Daily grip outsole'],
    image:
      'https://calcetto.in/cdn/shop/files/DSC_8813.jpg?v=1744199596&width=3840'
  },
  {
    _id: 'shoe-8',
    brand: 'Nike',
    name: 'Cushion Run Elite',
    price: 12499,
    category: 'Running',
    accent: ['#0f172a', '#38bdf8', '#e0f2fe'],
    heroAccent: ['#0f172a', '#38bdf8', '#e0f2fe'],
    primaryColorName: 'Blue / White',
    sizes: parseSizes('7,8,9,10,11'),
    colors: ['Blue', 'White'],
    description: 'Performance-style running shoe with a soft cushioned look.',
    features: ['Plush cushioning', 'Supportive structure', 'Road-ready grip'],
    image:
      'https://static.nike.com/a/images/f_auto,cs_srgb/w_960,c_limit/4e4ea44c-71e5-4458-ac3c-4c790423928a/nike%E2%80%99s-best-cushioned-shoes-for-running-and-walking.jpg'
  },
  {
    _id: 'shoe-9',
    brand: 'Generic',
    name: 'Quick Step Sport',
    price: 2899,
    category: 'Sport casual',
    accent: ['#1f2937', '#d1d5db', '#f9fafb'],
    heroAccent: ['#1f2937', '#d1d5db', '#f9fafb'],
    primaryColorName: 'Grey / White',
    sizes: parseSizes('6,7,8,9,10'),
    colors: ['Grey', 'White'],
    description: 'Simple versatile sneaker for casual daily wear.',
    features: ['Low weight', 'Comfort base', 'Easy styling'],
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKmL6obAg8K_WDW3NpSj33cKqLOJIcDpGudg&s'
  },
  {
    _id: 'shoe-10',
    brand: 'Adidas',
    name: 'Men Street Form',
    price: 7999,
    category: 'Lifestyle',
    accent: ['#111827', '#93c5fd', '#e5e7eb'],
    heroAccent: ['#111827', '#93c5fd', '#e5e7eb'],
    primaryColorName: 'Blue / White',
    sizes: parseSizes('7,8,9,10,11'),
    colors: ['Blue', 'White'],
    description: 'Clean men’s sneaker style suited to casual daily outfits.',
    features: ['Supportive fit', 'Street-ready look', 'Durable sole'],
    image:
      'https://brand.assets.adidas.com/image/upload/f_auto,q_1,fl_lossy/if_w_gt_800,w_800/shoes_men_tcc_d_44a809233a.jpg'
  },
  {
    _id: 'shoe-11',
    brand: 'Fausto',
    name: 'Fausto Black Edge',
    price: 3599,
    category: 'Casual',
    accent: ['#020617', '#111827', '#6b7280'],
    heroAccent: ['#020617', '#111827', '#6b7280'],
    primaryColorName: 'Black',
    sizes: parseSizes('6,7,8,9,10'),
    colors: ['Black'],
    description: 'Sharp black casual shoe with a dressy everyday crossover look.',
    features: ['Polished upper', 'Soft foot support', 'Smart casual styling'],
    image:
      'https://fausto.in/cdn/shop/files/FST_KI-696_BLACK-1_7ff79d18-e202-4218-929b-84fae372ec77_1200x1200.jpg?v=1718097115'
  },
  {
    _id: 'shoe-12',
    brand: 'Nike',
    name: 'Men Flex Urban',
    price: 8799,
    category: 'Casual trainer',
    accent: ['#78350f', '#f59e0b', '#fef3c7'],
    heroAccent: ['#78350f', '#f59e0b', '#fef3c7'],
    primaryColorName: 'Brown / White',
    sizes: parseSizes('7,8,9,10,11'),
    colors: ['Brown', 'White'],
    description: 'Warm-toned men’s shoe with a simple sporty-casual profile.',
    features: ['Comfort padding', 'Flexible outsole', 'Everyday wear ready'],
    image:
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVucyUyMHNob2V8ZW58MHx8MHx8fDA%3D'
  },
  {
    _id: 'shoe-13',
    brand: 'Nike',
    name: 'Metcon Power',
    price: 12999,
    category: 'Training',
    accent: ['#111827', '#f97316', '#fed7aa'],
    heroAccent: ['#111827', '#f97316', '#fed7aa'],
    primaryColorName: 'Orange / Black',
    sizes: parseSizes('7,8,9,10,11'),
    colors: ['Orange', 'Black'],
    description: 'Cross-training shoe designed for stability and gym sessions.',
    features: ['Stable base', 'Training grip', 'Secure upper support'],
    image:
      'https://hips.hearstapps.com/hmg-prod/images/whm250110-digital-ecomm-crosstrainingshoes-nikemet10-0787-691b6beaaec53.jpg?crop=0.503xw:1.00xh;0.365xw,0&resize=1200:*'
  }
];

export default fallbackProducts;