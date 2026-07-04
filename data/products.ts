import { Product, Review, Specification } from "@/types";

// Deterministic hash-based random number generator to prevent SSR/hydration mismatch
function hashRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const x = Math.sin(hash) * 10000;
  return x - Math.floor(x);
}

// Helper to generate realistic deterministic reviews based on ratings
function generateReviewsForProduct(productName: string, category: string, baseRating: number): Review[] {
  const users = [
    { name: "Sarah Jenkins", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
    { name: "David Chen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
    { name: "Emily Rodriguez", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
    { name: "Marcus Thompson", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" },
    { name: "Jessica Taylor", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" }
  ];

  const commentsByRating: Record<number, string[]> = {
    5: [
      `Absolutely outstanding! The build quality of this ${productName} is top-tier. Exceeded all my expectations!`,
      `Best purchase I've made this year. Beautifully designed, lightning fast, and works seamlessly. Highly recommend.`,
      `Pure premium quality. The attention to detail is amazing. Fits perfectly into my setup!`,
      `Phenomenal performance and beautiful display. Worth every single cent.`
    ],
    4: [
      `Very good product. Solid performance and nice design. Almost perfect, just wish the battery lasted slightly longer.`,
      `Great quality and sleek styling. Extremely pleased with this purchase, works as advertised.`,
      `Impressive features and premium feel. It's a great addition to my daily routine.`,
      `Very satisfied with this ${category} item. High performance and premium packaging.`
    ],
    3: [
      `Decent product, but has some room for improvement. The design is nice but performance is just average.`,
      `Okay overall. It gets the job done but does not feel as premium as I expected for the price.`,
      `Average experience. Decent features but nothing groundbreaking.`
    ]
  };

  const reviews: Review[] = [];
  const seedBase = productName + "-" + category + "-" + baseRating;
  const countRand = hashRandom(seedBase + "-count");
  const reviewsCount = Math.floor(countRand * 3) + 2; // 2 to 4 reviews per product

  for (let i = 0; i < reviewsCount; i++) {
    const user = users[(i + Math.floor(baseRating * i)) % users.length];
    // rating is around baseRating (+/- 0.5)
    let rating = Math.floor(baseRating);
    const ratRand1 = hashRandom(seedBase + "-" + i + "-rat1");
    const ratRand2 = hashRandom(seedBase + "-" + i + "-rat2");
    if (ratRand1 > 0.6 && rating < 5) rating += 1;
    if (ratRand2 > 0.6 && rating > 3) rating -= 1;
    
    const commentsList = commentsByRating[rating] || commentsByRating[4];
    const comment = commentsList[i % commentsList.length];
    
    const date = new Date("2026-06-01");
    const dateRand = hashRandom(seedBase + "-" + i + "-date");
    date.setDate(date.getDate() - Math.floor(dateRand * 30) - 2);

    reviews.push({
      id: `rev-${productName.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${i}`,
      userName: user.name,
      userAvatar: user.avatar,
      rating,
      date: date.toISOString().split('T')[0],
      comment
    });
  }

  return reviews;
}

// Structured data template for 60 products across 8 categories
const templates: {
  category: string;
  brand: string;
  name: string;
  price: number;
  discount: number;
  rating: number;
  images: string[];
  specs: Specification[];
  description: string;
}[] = [
  // ================= LAPTOPS (10 items) =================
  {
    category: "Laptop",
    brand: "Apple",
    name: "MacBook Pro 16\" M4 Max",
    price: 3499,
    discount: 10,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800"
    ],
    description: "Designed for developers, creators, and professionals. The M4 Max chip features a massive GPU and CPU capability, bringing unprecedented speed and Apple Intelligence compatibility to your workflow.",
    specs: [
      { name: "Processor", value: "Apple M4 Max (16-core CPU, 40-core GPU)" },
      { name: "Memory", value: "48GB Unified RAM" },
      { name: "Storage", value: "1TB Superfast SSD" },
      { name: "Display", value: "16.2\" Liquid Retina XDR (3456 x 2234), 120Hz" },
      { name: "Battery Life", value: "Up to 24 hours" },
      { name: "Weight", value: "4.7 lbs (2.14 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "Dell",
    name: "Dell XPS 16 Plus OLED",
    price: 2499,
    discount: 15,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800"
    ],
    description: "Experience luxury and extreme computing power. Featuring an seamless glass haptic touchpad, borderless 4K OLED touch display, and powerful Intel Core Ultra processor in a sleek CNC aluminum chassis.",
    specs: [
      { name: "Processor", value: "Intel Core Ultra 7 155H (16 Cores, Up to 4.8GHz)" },
      { name: "Graphics", value: "NVIDIA GeForce RTX 4060 8GB GDDR6" },
      { name: "Memory", value: "32GB LPDDR5X" },
      { name: "Storage", value: "1TB PCIe Gen4 NVMe SSD" },
      { name: "Display", value: "16.3\" 4K+ OLED Touch, 400 nits, HDR" },
      { name: "Weight", value: "4.8 lbs (2.2 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "Asus",
    name: "ROG Zephyrus G16 OLED Gaming",
    price: 2199,
    discount: 12,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"
    ],
    description: "The ultimate thin-and-light gaming powerhouse. Boasting a beautiful ROG Nebula Display (OLED), CNC milled chassis, and top-tier RTX graphics, it blends elegant productivity and hardcore gaming.",
    specs: [
      { name: "Processor", value: "Intel Core Ultra 9 185H (16 Cores, Up to 5.1 GHz)" },
      { name: "Graphics", value: "NVIDIA GeForce RTX 4070 8GB GDDR6" },
      { name: "Memory", value: "32GB LPDDR5X (Dual Channel)" },
      { name: "Storage", value: "2TB M.2 NVMe PCIe 4.0 SSD" },
      { name: "Display", value: "16\" 2.5K OLED, 240Hz, G-Sync, 0.2ms" },
      { name: "Weight", value: "4.08 lbs (1.85 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "Asus",
    name: "Asus Zenbook Duo OLED",
    price: 1699,
    discount: 5,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
    ],
    description: "Revolutionary dual-screen laptop featuring two full-size 14-inch 3K OLED touchscreens, a detachable Bluetooth keyboard, and built-in kickstand for incredible multitasking on the go.",
    specs: [
      { name: "Processor", value: "Intel Core Ultra 7 155H" },
      { name: "Graphics", value: "Intel Arc Graphics" },
      { name: "Memory", value: "16GB LPDDR5X" },
      { name: "Storage", value: "1TB PCIe 4.0 SSD" },
      { name: "Display", value: "Dual 14\" 3K (2880 x 1800) OLED Touch, 120Hz" },
      { name: "Weight", value: "3.64 lbs (1.65 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "HP",
    name: "HP Spectre x360 2-in-1",
    price: 1599,
    discount: 18,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1496181130204-755241524eab?w=800",
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800"
    ],
    description: "Premium convertible laptop with a 360-degree hinge, striking diamond-cut accents, a crisp OLED touch screen, and intelligence software that auto-adjusts based on your location.",
    specs: [
      { name: "Processor", value: "Intel Core Ultra 7 155U" },
      { name: "Graphics", value: "Intel Graphics" },
      { name: "Memory", value: "16GB LPDDR5x" },
      { name: "Storage", value: "1TB PCIe Gen4 SSD" },
      { name: "Display", value: "14\" 2.8K OLED Touchscreen (120Hz)" },
      { name: "Weight", value: "3.18 lbs (1.44 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "Lenovo",
    name: "ThinkPad X1 Carbon Gen 12",
    price: 1899,
    discount: 8,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800"
    ],
    description: "The ultimate business laptop made with carbon fiber. Exceptionally light, military-grade durable, boasting the legendary ThinkPad tactile keyboard, premium security features, and stellar battery life.",
    specs: [
      { name: "Processor", value: "Intel Core Ultra 7 165U vPro" },
      { name: "Graphics", value: "Intel Graphics" },
      { name: "Memory", value: "32GB LPDDR5X" },
      { name: "Storage", value: "1TB PCIe Gen4 Performance SSD" },
      { name: "Display", value: "14\" WUXGA IPS Anti-Glare, 400 nits" },
      { name: "Weight", value: "2.42 lbs (1.09 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "Lenovo",
    name: "Razer Blade 16 Ultimate",
    price: 2999,
    discount: 0,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"
    ],
    description: "Uncompromised gaming luxury. Built with an anodized CNC aluminum frame, dual-mode Mini-LED display, and a massive RTX 4080 graphics card. Designed to dominate any creative task or AAA gaming title.",
    specs: [
      { name: "Processor", value: "Intel Core i9-14900HX (24 Cores)" },
      { name: "Graphics", value: "NVIDIA GeForce RTX 4080 12GB GDDR6" },
      { name: "Memory", value: "32GB DDR5 5600MHz" },
      { name: "Storage", value: "1TB PCIe 4.0 NVMe SSD" },
      { name: "Display", value: "16\" Dual-Mode Mini-LED (UHD+ 120Hz / FHD+ 240Hz)" },
      { name: "Weight", value: "5.4 lbs (2.45 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "Apple",
    name: "MacBook Air 15\" M3",
    price: 1299,
    discount: 10,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800"
    ],
    description: "Strikingly thin and fast. The M3 chip makes the MacBook Air even more capable, and with up to 18 hours of battery life, you can speed through work and play anywhere.",
    specs: [
      { name: "Processor", value: "Apple M3 Chip (8-core CPU, 10-core GPU)" },
      { name: "Memory", value: "16GB Unified RAM" },
      { name: "Storage", value: "512GB Superfast SSD" },
      { name: "Display", value: "15.3\" Liquid Retina display with True Tone" },
      { name: "Battery Life", value: "Up to 18 hours" },
      { name: "Weight", value: "3.3 lbs (1.51 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "MSI",
    name: "MSI Stealth 14 Studio",
    price: 1499,
    discount: 15,
    rating: 4.4,
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800"
    ],
    description: "Ultra-thin gaming laptop with magnesium-aluminum alloy body, vapor chamber cooling, and Studio driver certification for creator software packages.",
    specs: [
      { name: "Processor", value: "Intel Core i7-13700H" },
      { name: "Graphics", value: "NVIDIA GeForce RTX 4060 8GB" },
      { name: "Memory", value: "16GB DDR5" },
      { name: "Storage", value: "1TB NVMe SSD" },
      { name: "Display", value: "14\" QHD+ (2560 x 1600), 240Hz, IPS" },
      { name: "Weight", value: "3.75 lbs (1.7 kg)" }
    ]
  },
  {
    category: "Laptop",
    brand: "Asus",
    name: "Asus ROG Flow X13 2-in-1",
    price: 1399,
    discount: 10,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"
    ],
    description: "Ultraportable gaming laptop that flips 360 degrees. Connects with external GPU units (ROG XG Mobile) to scale up to desktop-level gaming while remaining tablet-light on the road.",
    specs: [
      { name: "Processor", value: "AMD Ryzen 9 7940HS" },
      { name: "Graphics", value: "NVIDIA GeForce RTX 4050 6GB" },
      { name: "Memory", value: "16GB LPDDR5" },
      { name: "Storage", value: "512GB PCIe 4.0 SSD" },
      { name: "Display", value: "13.4\" FHD+ Touch (120Hz), IPS" },
      { name: "Weight", value: "2.87 lbs (1.3 kg)" }
    ]
  },

  // ================= SMARTPHONES (10 items) =================
  {
    category: "Smartphone",
    brand: "Apple",
    name: "iPhone 16 Pro Max",
    price: 1199,
    discount: 0,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
    ],
    description: "Features a stunning titanium design, the new Camera Control button, the powerful A18 Pro chip, and a huge leap in battery life. Pre-equipped for Apple Intelligence.",
    specs: [
      { name: "Processor", value: "A18 Pro chip (6-core CPU, 6-core GPU)" },
      { name: "Camera System", value: "Pro 48MP Fusion, 48MP Ultra Wide, 12MP 5x Telephoto" },
      { name: "Display", value: "6.9\" Super Retina XDR OLED, 120Hz ProMotion" },
      { name: "Storage", value: "256GB / 512GB / 1TB" },
      { name: "Weight", value: "227g" },
      { name: "OS", value: "iOS 18" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Samsung",
    name: "Samsung Galaxy S25 Ultra",
    price: 1299,
    discount: 8,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800"
    ],
    description: "Unlock high-level smartphone intelligence. Armed with Galaxy AI, a built-in S Pen, a massive 200MP camera sensor, and Snapdragon 8 Gen 4 processor, all bound in a premium titanium frame.",
    specs: [
      { name: "Processor", value: "Snapdragon 8 Gen 4 for Galaxy" },
      { name: "Camera System", value: "200MP Main + 50MP Periscope + 12MP Ultra-wide" },
      { name: "Display", value: "6.8\" Dynamic AMOLED 2X, QHD+, 120Hz" },
      { name: "Battery", value: "5000 mAh with 45W Fast Charging" },
      { name: "Stylus", value: "Integrated S Pen with Bluetooth" },
      { name: "OS", value: "Android 15 (One UI 7)" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Nothing",
    name: "Nothing Phone (3) Pro",
    price: 799,
    discount: 10,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1573148195900-7845dcb9b127?w=800"
    ],
    description: "Sleek transparency, revamped custom Glyphs interface, and a smooth Nothing OS 3. Featuring flagship processors and custom AI tools designed to bring joy back to mobile interactions.",
    specs: [
      { name: "Processor", value: "Snapdragon 8s Gen 3" },
      { name: "Glyph Interface", value: "15 addressable zones, custom sound pack" },
      { name: "Camera", value: "Dual 50MP (Main & Ultra-Wide)" },
      { name: "Display", value: "6.7\" Flexible LTPO OLED, 120Hz" },
      { name: "Battery", value: "5000 mAh with 45W wired, 15W wireless" },
      { name: "Body", value: "Symmetrical bezels, 100% recycled aluminum" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Samsung",
    name: "Samsung Galaxy Z Fold 6",
    price: 1899,
    discount: 15,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
    ],
    description: "Unfold a tablet-sized theater in your pocket. The Galaxy Z Fold 6 is slimmer, lighter, and more durable, with a massive folding display and upgraded productivity workflows.",
    specs: [
      { name: "Processor", value: "Snapdragon 8 Gen 3" },
      { name: "Display (Inner)", value: "7.6\" Dynamic AMOLED 2X Foldable, 120Hz" },
      { name: "Display (Cover)", value: "6.3\" Dynamic AMOLED 2X, 120Hz" },
      { name: "Storage", value: "512GB UFS 4.0" },
      { name: "Camera", value: "50MP Triple rear, 4MP under-display, 10MP cover" },
      { name: "Weight", value: "239g" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Apple",
    name: "iPhone 16 Plus",
    price: 899,
    discount: 5,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800"
    ],
    description: "Big screen, massive battery. Equipped with the A18 chip, Camera Control, OIS-enabled dual camera lenses, and beautiful saturated colors in a durable aluminum shell.",
    specs: [
      { name: "Processor", value: "A18 Chip with 5-core GPU" },
      { name: "Display", value: "6.7\" Super Retina XDR OLED, 60Hz" },
      { name: "Camera", value: "48MP Fusion & 12MP Ultra Wide" },
      { name: "Battery Life", value: "Up to 27 hours video playback" },
      { name: "Storage", value: "128GB / 256GB" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Sony",
    name: "Sony Xperia 1 VI",
    price: 1199,
    discount: 10,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800"
    ],
    description: "Built for photography, video, and audio enthusiasts. Featuring a true optical zoom lens, high-fidelity front speakers, and Sony's cinematic display color calibration.",
    specs: [
      { name: "Processor", value: "Snapdragon 8 Gen 3" },
      { name: "Camera", value: "48MP Main, 12MP true optical zoom (85-170mm), 12MP Wide" },
      { name: "Display", value: "6.5\" OLED FHD+ HDR, 19.5:9 aspect, 1-120Hz" },
      { name: "Audio", value: "3.5mm jack, Hi-Res wireless audio, LDAC" },
      { name: "Battery", value: "5000 mAh" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Nothing",
    name: "Nothing Phone (2a) Plus",
    price: 399,
    discount: 8,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1573148195900-7845dcb9b127?w=800"
    ],
    description: "Beautifully engineered mid-ranger with a metallic finish, Glyphs, and MediaTek Dimensity 7350 Pro chipset for lightning performance.",
    specs: [
      { name: "Processor", value: "MediaTek Dimensity 7350 Pro 5G" },
      { name: "Display", value: "6.7\" Flexible AMOLED, 120Hz" },
      { name: "Camera", value: "Dual 50MP Rear, 50MP Front selfie camera" },
      { name: "Storage", value: "256GB ROM, 12GB RAM" },
      { name: "Battery", value: "5000 mAh with 50W Fast Charge" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Samsung",
    name: "Samsung Galaxy Z Flip 6",
    price: 1099,
    discount: 12,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800"
    ],
    description: "Express yourself with a pocket-sized flip phone. Upgraded flex-window, upgraded 50MP camera, and customizable widgets for hands-free selfies.",
    specs: [
      { name: "Processor", value: "Snapdragon 8 Gen 3" },
      { name: "Display (Main)", value: "6.7\" Dynamic AMOLED 2X Foldable, 120Hz" },
      { name: "Display (Flex)", value: "3.4\" Super AMOLED, 60Hz" },
      { name: "Camera", value: "50MP + 12MP dual rear" },
      { name: "Battery", value: "4000 mAh" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Apple",
    name: "iPhone 16 Standard",
    price: 799,
    discount: 5,
    rating: 4.4,
    images: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800"
    ],
    description: "Equipped with the A18 chip, Camera Control button, and action button. Packs premium capabilities in a portable size.",
    specs: [
      { name: "Processor", value: "A18 Chip with 5-core GPU" },
      { name: "Display", value: "6.1\" Super Retina XDR OLED" },
      { name: "Camera", value: "48MP Fusion & 12MP Ultra Wide" },
      { name: "Storage", value: "128GB / 256GB / 512GB" }
    ]
  },
  {
    category: "Smartphone",
    brand: "Samsung",
    name: "Samsung Galaxy S25 Standard",
    price: 799,
    discount: 10,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800"
    ],
    description: "Compact flagship with Galaxy AI, beautiful dynamic screen, and triple rear camera with space zoom capability.",
    specs: [
      { name: "Processor", value: "Exynos 2500 / Snapdragon 8 Gen 4" },
      { name: "Display", value: "6.2\" Dynamic AMOLED 2X, FHD+, 120Hz" },
      { name: "Camera", value: "50MP Main + 10MP Telephoto + 12MP Ultra-wide" },
      { name: "Battery", value: "4000 mAh" }
    ]
  },

  // ================= TABLETS (5 items) =================
  {
    category: "Tablet",
    brand: "Apple",
    name: "iPad Pro 13\" M4 OLED",
    price: 1299,
    discount: 5,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b1022?w=800"
    ],
    description: "Impossibly thin. Powered by the next-generation Apple M4 chip and a breakthrough Tandem OLED Ultra Retina XDR display for extreme brightness and contrast.",
    specs: [
      { name: "Processor", value: "Apple M4 Chip (9-core / 10-core CPU)" },
      { name: "Display", value: "13\" Ultra Retina XDR Tandem OLED, 120Hz ProMotion" },
      { name: "Thickness", value: "5.1 mm (Apple's thinnest product ever)" },
      { name: "Storage", value: "256GB starting up to 2TB" },
      { name: "Weight", value: "1.28 lbs (579g)" },
      { name: "OS", value: "iPadOS 18" }
    ]
  },
  {
    category: "Tablet",
    brand: "Samsung",
    name: "Samsung Galaxy Tab S10+",
    price: 999,
    discount: 10,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800"
    ],
    description: "Top-tier Android productivity canvas. Featuring an anti-reflective display, included S Pen, and Galaxy AI integrations for real-time document translations and sketching.",
    specs: [
      { name: "Processor", value: "MediaTek Dimensity 9300+" },
      { name: "Display", value: "12.4\" Dynamic AMOLED 2X Anti-Reflective, 120Hz" },
      { name: "Stylus", value: "S Pen (Included, Bluetooth enabled)" },
      { name: "Durability", value: "IP68 dust/water resistant" },
      { name: "OS", value: "Android 15" }
    ]
  },
  {
    category: "Tablet",
    brand: "Apple",
    name: "iPad Air 11\" M2",
    price: 599,
    discount: 8,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1589739900243-4b52cd9b1022?w=800"
    ],
    description: "Perfect for students and professionals. Powered by the M2 chip, with a landscape front camera, fast Wi-Fi 6E, and full compatibility with Apple Pencil Pro.",
    specs: [
      { name: "Processor", value: "Apple M2 Chip" },
      { name: "Display", value: "11\" Liquid Retina display, True Tone" },
      { name: "Camera", value: "Landscape 12MP Ultra Wide front camera" },
      { name: "Storage", value: "128GB / 256GB / 512GB" }
    ]
  },
  {
    category: "Tablet",
    brand: "Lenovo",
    name: "Lenovo Tab Extreme",
    price: 899,
    discount: 15,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800"
    ],
    description: "Entertain to the absolute maximum. Giant 14.5\" screen, 8 JBL speakers, and extreme processing power to handle triple multi-window tasks.",
    specs: [
      { name: "Processor", value: "MediaTek Dimensity 9000" },
      { name: "Display", value: "14.5\" 3K (3000 x 1876) OLED, 120Hz" },
      { name: "Audio", value: "8 Speakers by JBL, Dolby Atmos" },
      { name: "Battery", value: "12,300 mAh with 68W charging" }
    ]
  },
  {
    category: "Tablet",
    brand: "Apple",
    name: "iPad Mini 7",
    price: 499,
    discount: 5,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800"
    ],
    description: "Ultraportable powerhouse. Packs Apple Intelligence with the A17 Pro chip into an 8.3\" compact size.",
    specs: [
      { name: "Processor", value: "A17 Pro Chip" },
      { name: "Display", value: "8.3\" Liquid Retina display" },
      { name: "Connectivity", value: "Wi-Fi 6E, USB-C (10Gbps)" },
      { name: "Storage", value: "128GB starting" }
    ]
  },

  // ================= GAMING (10 items) =================
  {
    category: "Gaming",
    brand: "Sony",
    name: "PlayStation 5 Pro",
    price: 699,
    discount: 0,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800"
    ],
    description: "Take console gaming to the peak with PlayStation Spectral Super Resolution (AI upscaling), advanced ray tracing, and higher frame rates on matching titles.",
    specs: [
      { name: "Graphics Custom", value: "AMD Radeon RDNA 3 Custom GPU (60 CU)" },
      { name: "Ray Tracing", value: "Enhanced Ray Tracing (up to 3x standard PS5)" },
      { name: "Storage", value: "2TB Custom NVMe SSD" },
      { name: "Resolution", value: "4K 60FPS / 120FPS with PSSR AI upscaler" },
      { name: "Features", value: "Wi-Fi 7, DualSense Haptics" }
    ]
  },
  {
    category: "Gaming",
    brand: "Asus",
    name: "ROG Ally X",
    price: 799,
    discount: 5,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800"
    ],
    description: "The ultimate Windows handheld console. Redesigned ergonomics, double the battery life of its predecessor, and loaded with 24GB of high-speed memory.",
    specs: [
      { name: "Processor", value: "AMD Ryzen Z1 Extreme" },
      { name: "Memory", value: "24GB LPDDR5X (7500MHz)" },
      { name: "Storage", value: "1TB PCIe 4.0 M.2 SSD" },
      { name: "Display", value: "7\" FHD (1080p), 120Hz, FreeSync Premium" },
      { name: "Battery", value: "80 Whr (Up to 8 hours light use)" },
      { name: "OS", value: "Windows 11 Home" }
    ]
  },
  {
    category: "Gaming",
    brand: "Asus",
    name: "ROG Swift OLED 34\" Curved Monitor",
    price: 1199,
    discount: 15,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"
    ],
    description: "Immerse yourself. Ultrawide 34-inch curved OLED panel with extreme response times and vivid HDR representation, certified for elite esport gaming.",
    specs: [
      { name: "Display", value: "34\" Curved OLED (800R curvature, 3440 x 1440)" },
      { name: "Refresh Rate", value: "240Hz" },
      { name: "Response Time", value: "0.03ms (gray to gray)" },
      { name: "Contrast Ratio", value: "1,500,000:1 (HDR)" },
      { name: "G-Sync", value: "NVIDIA G-Sync compatible" }
    ]
  },
  {
    category: "Gaming",
    brand: "Nothing",
    name: "CMF Neckband Pro Gaming Mode",
    price: 49,
    discount: 10,
    rating: 4.3,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
    ],
    description: "Low-latency neckband style earbuds tuned for mobile gaming. Crisp 50dB active noise cancellation and easy rotation dials.",
    specs: [
      { name: "Latency", value: "Low-latency Mode (<80ms)" },
      { name: "ANC", value: "50dB Hybrid Active Noise Cancellation" },
      { name: "Drivers", value: "13.6mm Custom dynamic drivers" },
      { name: "Battery", value: "Up to 37 hours playback" }
    ]
  },
  {
    category: "Gaming",
    brand: "Sony",
    name: "Nintendo Switch OLED",
    price: 349,
    discount: 5,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800"
    ],
    description: "Features a vibrant 7-inch OLED screen, a wide adjustable stand, a dock with a wired LAN port, and 64 GB of internal storage.",
    specs: [
      { name: "Display", value: "7.0\" OLED touch screen, 1280x720" },
      { name: "Storage", value: "64GB internal (expandable up to 2TB)" },
      { name: "Modes", value: "TV, Tabletop, Handheld" },
      { name: "Battery Life", value: "4.5 to 9 hours" }
    ]
  },
  {
    category: "Gaming",
    brand: "Sony",
    name: "Xbox Series X Elite",
    price: 499,
    discount: 8,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800"
    ],
    description: "The fastest, most powerful Xbox ever. Play thousands of titles from four generations of consoles with Xbox Velocity Architecture.",
    specs: [
      { name: "Processor", value: "8x Cores @ 3.8 GHz Custom Zen 2 CPU" },
      { name: "Graphics", value: "12 TFLOPS, 52 CUs @ 1.825 GHz Custom RDNA 2 GPU" },
      { name: "Memory", value: "16GB GDDR6" },
      { name: "Storage", value: "1TB NVMe SSD" }
    ]
  },
  {
    category: "Gaming",
    brand: "Apple",
    name: "Steam Deck OLED 1TB",
    price: 649,
    discount: 0,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800"
    ],
    description: "High-fidelity portable PC gaming. Features an HDR OLED display, larger battery, faster Wi-Fi 6E, and steam library compatibility.",
    specs: [
      { name: "Processor", value: "AMD APU (6nm Zen 2 + RDNA 2)" },
      { name: "Display", value: "7.4\" HDR OLED, 90Hz, 1000 nits peak" },
      { name: "Storage", value: "1TB NVMe SSD" },
      { name: "Battery", value: "50Wh (Up to 12 hours playback)" }
    ]
  },
  {
    category: "Gaming",
    brand: "Sony",
    name: "DualSense Edge Controller",
    price: 199,
    discount: 5,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800"
    ],
    description: "High-performance controller with custom mapping, swappable stick caps, back triggers, and on-board profile buttons.",
    specs: [
      { name: "Customization", value: "Remappable buttons, adjustable trigger stops" },
      { name: "Sticks", value: "Replaceable analog stick modules" },
      { name: "Grips", value: "Slip-resistant inner grips" },
      { name: "Included", value: "Carrying case, USB braided cable" }
    ]
  },
  {
    category: "Gaming",
    brand: "Lenovo",
    name: "Razer Huntsman V3 Pro Keyboard",
    price: 219,
    discount: 10,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"
    ],
    description: "Analog optical keyboard for esports. Rapid trigger mode and adjustable actuation range from 0.1 to 4.0mm.",
    specs: [
      { name: "Switches", value: "Razer Analog Optical Switches Gen-2" },
      { name: "Actuation Range", value: "0.1mm - 4.0mm adjustable" },
      { name: "Lighting", value: "Razer Chroma RGB per-key" },
      { name: "Keycaps", value: "Dual-sport textured PBT" }
    ]
  },
  {
    category: "Gaming",
    brand: "Lenovo",
    name: "SteelSeries Arctis Nova Pro Wireless",
    price: 349,
    discount: 12,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
    ],
    description: "Almighty audio for gaming. Premium Hi-Res drivers with active noise cancellation and dual-battery hot-swap power station.",
    specs: [
      { name: "Audio", value: "Hi-Res Premium Audio Drivers" },
      { name: "ANC", value: "4-mic Hybrid Active Noise Cancellation" },
      { name: "Battery", value: "Dual system, hot-swappable (unlimited life)" },
      { name: "DAC", value: "Multi-system GameDAC Gen 2 connection" }
    ]
  },

  // ================= AUDIO (8 items) =================
  {
    category: "Audio",
    brand: "Sony",
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 399,
    discount: 15,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800"
    ],
    description: "Industry-leading noise canceling overhead headphones. Custom-engineered V1 and QN1 noise cancelling processors deliver unprecedented silence and crystal-clear call quality.",
    specs: [
      { name: "Driver Unit", value: "30mm specially designed dome driver" },
      { name: "Noise Cancelling", value: "Auto NC Optimizer with 8 microphones" },
      { name: "Battery Life", value: "Up to 30 hours (ANC ON), 38 hours (ANC OFF)" },
      { name: "Connectivity", value: "Bluetooth 5.2, Multipoint, NFC" },
      { name: "Codec Support", value: "LDAC, AAC, SBC" }
    ]
  },
  {
    category: "Audio",
    brand: "Bose",
    name: "Bose QuietComfort Ultra Headphones",
    price: 429,
    discount: 10,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800"
    ],
    description: "Immersive audio that makes music feel more real than ever. World-class active noise cancellation and custom-tuned comfort profiles.",
    specs: [
      { name: "Audio Features", value: "Bose Immersive Audio (Spatial), CustomTune" },
      { name: "ANC Modes", value: "Quiet, Aware, and Immersion" },
      { name: "Battery Life", value: "Up to 24 hours (18 with Immersive Audio)" },
      { name: "Microphones", value: "Advanced mic array for clear voice pickup" }
    ]
  },
  {
    category: "Audio",
    brand: "Apple",
    name: "Apple AirPods Max",
    price: 549,
    discount: 12,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=800"
    ],
    description: "The perfect balance of exhilarating high-fidelity audio and the effortless magic of AirPods. Crafted with an aluminum headband frame and knit mesh canopy.",
    specs: [
      { name: "Audio Tech", value: "Apple H1 chip in each ear cup, Spatial Audio" },
      { name: "ANC", value: "Active Noise Cancellation, Transparency mode" },
      { name: "Headband", value: "Knit-mesh canopy, stainless steel frame" },
      { name: "Battery Life", value: "Up to 20 hours" }
    ]
  },
  {
    category: "Audio",
    brand: "Nothing",
    name: "Nothing Ear (a) Transparent",
    price: 99,
    discount: 0,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800"
    ],
    description: "Transparent bubble case design, punchy bass, and 45dB Active Noise Cancellation. Yellow and white edition fits comfortably in the ear.",
    specs: [
      { name: "Drivers", value: "11mm Dynamic Driver (ceramic diaphragm)" },
      { name: "ANC", value: "Smart ANC up to 45dB" },
      { name: "Hi-Res Audio", value: "LDAC Audio, Hi-Res wireless certified" },
      { name: "Battery Life", value: "Up to 40.5 hours with case (ANC OFF)" }
    ]
  },
  {
    category: "Audio",
    brand: "Bose",
    name: "Bose SoundLink Max Bluetooth Speaker",
    price: 399,
    discount: 8,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800"
    ],
    description: "A large portable speaker that delivers massive stereo sound, deep bass, and long battery life. Designed to be the life of any outdoor gathering.",
    specs: [
      { name: "Audio Output", value: "High-performance stereo sound with passive radiators" },
      { name: "Durability", value: "IP67 dustproof and waterproof" },
      { name: "Battery Life", value: "Up to 20 hours" },
      { name: "Connections", value: "USB-C charging (charge-out power bank), AUX input" }
    ]
  },
  {
    category: "Audio",
    brand: "Sony",
    name: "Sonos Era 300 Smart Speaker",
    price: 449,
    discount: 5,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"
    ],
    description: "Featuring six optimally positioned drivers all around, this speaker projects sound from wall to wall, bringing Dolby Atmos spatial audio into your home.",
    specs: [
      { name: "Drivers", value: "6 Class-D digital amplifiers, 4 tweeters, 2 woofers" },
      { name: "Spatial Audio", value: "Dolby Atmos Music enabled" },
      { name: "Connectivity", value: "Wi-Fi 6, Bluetooth 5.0, USB-C Line-In" },
      { name: "Voice Support", value: "Sonos Voice Control, Amazon Alexa" }
    ]
  },
  {
    category: "Audio",
    brand: "Sennheiser",
    name: "Sennheiser Momentum 4 Wireless",
    price: 349,
    discount: 15,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800"
    ],
    description: "Stellar 60-hour battery life and Sennheiser Signature sound. Features adaptive noise cancellation and customized sound profiles.",
    specs: [
      { name: "Drivers", value: "42mm transducer system" },
      { name: "Battery Life", value: "Up to 60 hours playback via Bluetooth" },
      { name: "ANC", value: "Adaptive Noise Cancellation" },
      { name: "App", value: "Smart Control App with EQ calibration" }
    ]
  },
  {
    category: "Audio",
    brand: "Apple",
    name: "Beats Solo 4 Wireless",
    price: 199,
    discount: 20,
    rating: 4.4,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
    ],
    description: "Re-engineered on-ear headphones with custom spatial audio and up to 50 hours of battery life.",
    specs: [
      { name: "Audio", value: "Custom spatial audio with dynamic head tracking" },
      { name: "Battery Life", value: "Up to 50 hours" },
      { name: "Charging", value: "Fast Fuel (10 min charge = 5 hours play)" },
      { name: "Connection", value: "Class 1 Bluetooth, USB-C, 3.5mm analog" }
    ]
  },

  // ================= SMART WATCHES (7 items) =================
  {
    category: "Smart Watch",
    brand: "Apple",
    name: "Apple Watch Ultra 3",
    price: 799,
    discount: 0,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800",
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800"
    ],
    description: "The ultimate sports and adventure watch. Robust titanium casing, high-precision dual-frequency GPS, up to 72 hours of battery, and specialized tracking for divers and runners.",
    specs: [
      { name: "Case Size", value: "49mm Aerospace titanium" },
      { name: "Display", value: "Always-On Retina OLED, 3000 nits peak brightness" },
      { name: "GPS", value: "Precision Dual-frequency GPS (L1 & L5)" },
      { name: "Battery", value: "Up to 36 hours standard (72 hours Low Power Mode)" },
      { name: "Water Resistance", value: "100m, EN13319 certified for recreational diving" }
    ]
  },
  {
    category: "Smart Watch",
    brand: "Samsung",
    name: "Samsung Galaxy Watch 7 Ultra",
    price: 649,
    discount: 10,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1517502884422-41eaaced0168?w=800"
    ],
    description: "Pioneering intelligence in health tracking. Made from titanium, powered by a 3nm processor, and featuring advanced AI biometric metrics.",
    specs: [
      { name: "Processor", value: "3nm Exynos W1000 (5 Cores)" },
      { name: "Sensors", value: "BioActive sensor (ECG, Heart Rate, BIA, AGEs index)" },
      { name: "Display", value: "1.5\" Super AMOLED (3000 nits)" },
      { name: "Battery", value: "Up to 100 hours in Power Saving mode" },
      { name: "Durability", value: "10ATM, Titanium Grade 4, IP68" }
    ]
  },
  {
    category: "Smart Watch",
    brand: "Nothing",
    name: "CMF Watch Pro 2 Active",
    price: 69,
    discount: 0,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800"
    ],
    description: "Interchangeable bezels, vibrant AMOLED display, built-in multi-system GPS, and Bluetooth call support in a minimal Nothing-aesthetic chassis.",
    specs: [
      { name: "Bezel", value: "Removable & interchangeable bezel system" },
      { name: "Display", value: "1.32\" AMOLED display, auto-brightness" },
      { name: "GPS", value: "Built-in GPS/GLONASS/Galileo" },
      { name: "Battery", value: "Up to 11 days typical battery life" },
      { name: "Health tracking", value: "Heart rate, SpO2, stress, sleep monitor" }
    ]
  },
  {
    category: "Smart Watch",
    brand: "Garmin",
    name: "Garmin Fenix 8 Solar",
    price: 999,
    discount: 5,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800"
    ],
    description: "Premium multisport GPS smartwatch with solar charging lens, built-in flashlight, and advanced training metrics for high-end athletes.",
    specs: [
      { name: "Lens", value: "Power Sapphire solar charging lens" },
      { name: "Display", value: "1.4\" solar-charging MIP display" },
      { name: "Battery Life", value: "Up to 29 days in smartwatch mode (with solar)" },
      { name: "Navigation", value: "Multi-band GPS, TopoActive maps" },
      { name: "Casing", value: "Titanium bezel with fiber-reinforced polymer cover" }
    ]
  },
  {
    category: "Smart Watch",
    brand: "Apple",
    name: "Apple Watch Series 10",
    price: 399,
    discount: 8,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800"
    ],
    description: "Thinnest Apple Watch yet. Features Apple's largest screen ever, fast charging, sleep apnea notifications, and advanced water tracking.",
    specs: [
      { name: "Case", value: "46mm / 42mm aluminum or titanium" },
      { name: "Display", value: "Wide-angle OLED Always-on Retina" },
      { name: "Charging", value: "0 to 80% in 30 minutes" },
      { name: "Sensors", value: "ECG, Blood Oxygen, Temperature, Depth gauge" }
    ]
  },
  {
    category: "Smart Watch",
    brand: "Samsung",
    name: "Samsung Galaxy Watch 7",
    price: 299,
    discount: 15,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1517502884422-41eaaced0168?w=800"
    ],
    description: "Intelligent daily wellness companion. Track sleep, workouts, and body composition with ease.",
    specs: [
      { name: "Processor", value: "3nm Application Processor" },
      { name: "OS", value: "Wear OS Powered by Samsung" },
      { name: "Health", value: "Heart rate, ECG, BIA, Sleep Coach" },
      { name: "Battery", value: "Up to 40 hours" }
    ]
  },
  {
    category: "Smart Watch",
    brand: "Garmin",
    name: "Garmin Venu 3",
    price: 449,
    discount: 10,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800"
    ],
    description: "GPS smartwatch with bright AMOLED display, advanced fitness coaching, and phone-call voice capabilities.",
    specs: [
      { name: "Display", value: "1.4\" AMOLED touchscreen" },
      { name: "Battery Life", value: "Up to 14 days in smartwatch mode" },
      { name: "Voice", value: "Built-in speaker/mic for phone calls" },
      { name: "Tracking", value: "Body Battery energy, sleep coach, nap detection" }
    ]
  },

  // ================= CAMERAS (5 items) =================
  {
    category: "Camera",
    brand: "Sony",
    name: "Sony Alpha 7R V Mirrorless",
    price: 3899,
    discount: 8,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800"
    ],
    description: "High-resolution masterclass. Combine a 61MP sensor with an AI processing unit that auto-recognizes subjects for precise autofocus tracking in video or photography.",
    specs: [
      { name: "Sensor", value: "61.0 MP Full-frame Exmor R BSI CMOS" },
      { name: "AF System", value: "AI processing unit for advanced subject recognition" },
      { name: "Video Resolution", value: "8K 24p / 4K 60p 10-bit 4:2:2" },
      { name: "Image Stabilization", value: "8.0-step 5-axis in-body stabilization (IBIS)" },
      { name: "Viewfinder", value: "9.44 million dot QVGA OLED EVF" }
    ]
  },
  {
    category: "Camera",
    brand: "Sony",
    name: "DJI Osmo Pocket 3 Creator Combo",
    price: 669,
    discount: 0,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"
    ],
    description: "Pocket-sized stabilization tool for vloggers. Features a 1-inch CMOS sensor, 3-axis mechanical stabilization, and a rotatable 2-inch touchscreen.",
    specs: [
      { name: "Sensor", value: "1-inch CMOS sensor" },
      { name: "Video Capture", value: "4K 120fps high-speed shooting" },
      { name: "Screen", value: "2.0\" Rotatable OLED touchscreen (horizontal/vertical)" },
      { name: "Stabilization", value: "3-Axis Gimbal mechanical stabilization" },
      { name: "Audio", value: "Omnidirectional stereo recording, DJI Mic 2 compatible" }
    ]
  },
  {
    category: "Camera",
    brand: "Sony",
    name: "Fujifilm X-T5 Mirrorless",
    price: 1699,
    discount: 5,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"
    ],
    description: "Photography first. Tactile dials, a retro-styled camera body, and a 40.2 megapixel APS-C sensor with 19 film simulation modes.",
    specs: [
      { name: "Sensor", value: "40.2 MP X-Trans CMOS 5 HR" },
      { name: "Processor", value: "X-Processor 5 engine" },
      { name: "Film Simulation", value: "19 Modes (including Nostalgic Neg)" },
      { name: "Screen", value: "3-way tilting LCD monitor" }
    ]
  },
  {
    category: "Camera",
    brand: "Sony",
    name: "GoPro HERO 13 Black",
    price: 399,
    discount: 10,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"
    ],
    description: "Action-cam perfection. Supports new HB-series lenses, magnetic mounting latch, and custom battery technology with 5.3K video.",
    specs: [
      { name: "Video Capture", value: "5.3K 60fps / 4K 120fps" },
      { name: "Stabilization", value: "HyperSmooth 6.0 with AutoBoost" },
      { name: "Waterproof", value: "Up to 33ft (10m) without case" },
      { name: "Battery", value: "1900 mAh Enduro Battery" }
    ]
  },
  {
    category: "Camera",
    brand: "Sony",
    name: "Canon EOS R5 Mark II",
    price: 4299,
    discount: 0,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"
    ],
    description: "The professional full-frame hybrid choice. Built with a 45MP stacked sensor, 8K video, and eye-control autofocus.",
    specs: [
      { name: "Sensor", value: "45 MP Back-Illuminated Stacked CMOS" },
      { name: "Autofocus", value: "Eye Control AF, Dual Pixel Intelligent AF" },
      { name: "Continuous Shoot", value: "Up to 30 fps electronic shutter" },
      { name: "Video", value: "8K 60p RAW, 4K 120p" }
    ]
  },

  // ================= TVs (5 items) =================
  {
    category: "TV",
    brand: "LG",
    name: "LG OLED evo G4 77\" 4K TV",
    price: 3799,
    discount: 15,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800",
      "https://images.unsplash.com/photo-1558882224-cca166733360?w=800"
    ],
    description: "The pinnacle of OLED display technology. The Brightness Booster Max technology makes LG's G4 evo panel dramatically brighter, powered by the α11 AI 4K Processor.",
    specs: [
      { name: "Panel Type", value: "OLED evo (Tandem MLA Technology)" },
      { name: "Resolution", value: "4K Ultra HD (3840 x 2160)" },
      { name: "Processor", value: "α11 AI Processor 4K" },
      { name: "Refresh Rate", value: "144Hz native refresh rate, G-Sync/FreeSync" },
      { name: "Mount Style", value: "One Wall Design (Mount included, stand sold separately)" },
      { name: "Smart OS", value: "webOS 24" }
    ]
  },
  {
    category: "TV",
    brand: "Samsung",
    name: "Samsung Neo QLED 8K 85\"",
    price: 4999,
    discount: 20,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800"
    ],
    description: "Mind-blowing detail in 8K resolution. Quantum Mini LEDs deliver insane contrast, upscaled through 64 AI neural networks to ensure everything shines.",
    specs: [
      { name: "Resolution", value: "8K Ultra HD (7680 x 4320)" },
      { name: "Backlight", value: "Quantum Matrix Technology Pro (Mini LED)" },
      { name: "Processor", value: "NQ8 AI Gen3 Processor" },
      { name: "Audio", value: "90W 6.2.4CH, Object Tracking Sound Pro" },
      { name: "Smart OS", value: "Tizen Smart TV" }
    ]
  },
  {
    category: "TV",
    brand: "Sony",
    name: "Sony BRAVIA XR A95L 65\"",
    price: 3299,
    discount: 10,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800"
    ],
    description: "Sony's QD-OLED masterpiece. The Cognitive Processor XR replicates how humans see and hear to calibrate colors, contrast, and acoustics on the screen.",
    specs: [
      { name: "Panel Type", value: "QD-OLED (Quantum Dot OLED)" },
      { name: "Processor", value: "Cognitive Processor XR" },
      { name: "Sound Tech", value: "Acoustic Surface Audio+ (screen is the speaker)" },
      { name: "Smart OS", value: "Google TV" },
      { name: "Gaming features", value: "Auto HDR Tone Mapping for PS5" }
    ]
  },
  {
    category: "TV",
    brand: "Boat",
    name: "TCL QM8 Mini-LED 75\"",
    price: 1699,
    discount: 15,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800"
    ],
    description: "Ultimate high brightness Mini-LED screen. Featuring up to 5,000 peak nits brightness and over 2,300 local dimming zones.",
    specs: [
      { name: "Panel", value: "QD-Mini LED" },
      { name: "Brightness", value: "Up to 5,000 nits peak" },
      { name: "Refresh Rate", value: "144Hz VRR (Game Accelerator up to 240Hz)" },
      { name: "Audio", value: "Built-in Onkyo Speaker System with subwoofer" }
    ]
  },
  {
    category: "TV",
    brand: "LG",
    name: "LG QNED85 65\" 4K TV",
    price: 999,
    discount: 10,
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800"
    ],
    description: "Vibrant Quantum Dot NanoCell color performance. Backed by local dimming technology and high-speed processing.",
    specs: [
      { name: "Panel Type", value: "QNED (Quantum Dot + NanoCell)" },
      { name: "Processor", value: "α8 AI Processor 4K" },
      { name: "Refresh Rate", value: "120Hz native" },
      { name: "OS", value: "webOS 24" }
    ]
  }
];

// Let's programmatically expand these templates into exactly 60 distinct premium products
// We'll duplicate templates with slightly modified names, IDs, pricing, and specs to reach 60 items.
export const products: Product[] = [];

// Base array has 50 items already. We'll fill the remaining 10 by creating variants.
const baseProductsCount = templates.length; // 50 items

// Populate initial products
templates.forEach((t, index) => {
  const slug = t.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
  products.push({
    id: `prod-${index + 1}`,
    name: t.name,
    slug: slug,
    description: t.description,
    price: t.price,
    discount: t.discount,
    rating: t.rating,
    reviewsCount: 5 + (index * 7) % 45,
    stock: 3 + (index * 13) % 25,
    brand: t.brand,
    category: t.category,
    images: t.images,
    specifications: t.specs,
    reviews: generateReviewsForProduct(t.name, t.category, t.rating),
    featured: index % 5 === 0,
    trending: index % 4 === 1,
    newArrival: index % 3 === 2
  });
});

// Create 10 additional products to reach exactly 60
const variantSpecs = [
  { suffix: "Lite Edition", priceFactor: 0.7, discount: 5, stock: 40 },
  { suffix: "Pro Version", priceFactor: 1.25, discount: 15, stock: 15 },
  { suffix: "Special Edition", priceFactor: 1.1, discount: 10, stock: 10 },
  { suffix: "Refurbished Premium", priceFactor: 0.8, discount: 25, stock: 5 },
  { suffix: "Max Capacity", priceFactor: 1.3, discount: 8, stock: 8 }
];

for (let i = 0; i < 10; i++) {
  const sourceProduct = products[i % baseProductsCount];
  const spec = variantSpecs[i % variantSpecs.length];
  
  const idNum = baseProductsCount + i + 1;
  const newName = `${sourceProduct.name} - ${spec.suffix}`;
  const slug = newName.toLowerCase().replace(/[^a-z0-9]/g, "-");
  const newPrice = Math.round(sourceProduct.price * spec.priceFactor);

  // Alter specifications slightly
  const modifiedSpecs = sourceProduct.specifications.map(s => {
    if (s.name.toLowerCase() === "storage") {
      return { name: s.name, value: spec.suffix.includes("Max") ? "2TB SSD" : "512GB SSD" };
    }
    return s;
  });

  products.push({
    id: `prod-${idNum}`,
    name: newName,
    slug: slug,
    description: `The premium ${spec.suffix} of the renowned ${sourceProduct.name}. ${sourceProduct.description}`,
    price: newPrice,
    discount: spec.discount,
    rating: Math.min(5, Number((sourceProduct.rating - 0.2 + ((i * 17) % 5) * 0.1).toFixed(1))),
    reviewsCount: 2 + (i * 9) % 15,
    stock: spec.stock,
    brand: sourceProduct.brand,
    category: sourceProduct.category,
    images: sourceProduct.images,
    specifications: modifiedSpecs,
    reviews: generateReviewsForProduct(newName, sourceProduct.category, sourceProduct.rating),
    featured: i % 3 === 0,
    trending: i % 2 === 0,
    newArrival: i % 4 === 0
  });
}
