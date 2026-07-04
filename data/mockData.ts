import { Blog } from "@/types";

export const brands = [
  { name: "Apple", logo: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=150" },
  { name: "Samsung", logo: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=150" },
  { name: "Sony", logo: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150" },
  { name: "Dell", logo: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=150" },
  { name: "HP", logo: "https://images.unsplash.com/photo-1496181130204-755241524eab?w=150" },
  { name: "Lenovo", logo: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=150" },
  { name: "Asus", logo: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=150" },
  { name: "MSI", logo: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=150" },
  { name: "LG", logo: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=150" },
  { name: "Boat", logo: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=150" },
  { name: "Nothing", logo: "https://images.unsplash.com/photo-1573148195900-7845dcb9b127?w=150" }
];

export const blogs: Blog[] = [
  {
    id: "blog-1",
    title: "The Future of Spatial Audio: How Bose & Apple are Reshaping Music",
    excerpt: "Spatial audio is transitioning from a tech gimmick into an audiophile standard. We dive deep into the acoustic engines powering the AirPods Max and QuietComfort Ultra.",
    content: "Spatial audio is no longer just a marketing buzzword. With the rise of Dolby Atmos Music, tracks are being remixed from the ground up to present three-dimensional space. Apple's H1/H2 chips and Bose's CustomTune engines track head movement and adjust acoustic reflection in real-time, matching sound directly to your ear shape. This revolution enables listeners to experience live concert halls or immersive studios directly from their living room. In this article, we explain the digital signal processing (DSP) and physics involved in creating acoustic immersion.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    date: "2026-06-28",
    author: "Alexander Mercer",
    readTime: "6 min read",
    category: "Audio Technology"
  },
  {
    id: "blog-2",
    title: "AI On-Device: Apple Intelligence vs. Galaxy AI in Daily Workflows",
    excerpt: "We put the iPhone 16 Pro Max and Samsung Galaxy S25 Ultra side by side to test translation, writing assistance, photo cleaning, and voice task execution.",
    content: "With on-device AI accelerators (NPUs) reaching over 40 TOPS (Trillion Operations Per Second), mobile processors no longer rely heavily on cloud APIs to process intelligence. Samsung's Galaxy AI offers instant interpreter tools, circle to search, and sketch-to-image conversions. Apple Intelligence embeds contextual understanding across apps, summarizing notifications and providing natural-language photo queries. We test how these models operate locally to preserve battery life and data privacy, and which system makes your professional routine more efficient.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800",
    date: "2026-07-02",
    author: "Elena Rostova",
    readTime: "8 min read",
    category: "Mobile Systems"
  },
  {
    id: "blog-3",
    title: "Choosing Your Next OLED panel: Tandem OLED vs QD-OLED vs WOLED",
    excerpt: "Confused by TV and tablet screen tech? We break down brightness, burn-in protection, color fidelity, and contrast levels of modern high-end panels.",
    content: "Screen technologies are advancing at a rapid rate. Tandem OLED, featured on Apple's new iPad Pro M4, stacks two light-emitting layers to achieve double the brightness and longer life. QD-OLED by Samsung uses blue OLED lights with quantum dot layers for bright, saturated colors. LG's WOLED (White OLED) utilizes white sub-pixels with color filters for extreme resolution scaling and thin wall mounting. We analyze color spectrum coverage, peak nits, risk of burn-in over 5 years, and which panel technology offers the best return on investment for console gamers, graphic artists, and cinephiles.",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800",
    date: "2026-07-04",
    author: "Kenji Sato",
    readTime: "5 min read",
    category: "Display Panels"
  }
];

export const faqs = [
  {
    id: "faq-1",
    question: "What is your shipping policy and delivery timeline?",
    answer: "We offer complimentary express shipping on all orders exceeding $150. For continental US addresses, standard delivery takes 2-4 business days. Overnight shipping option is available at checkout for an additional fee. Tracking details are generated and emailed immediately upon dispatch."
  },
  {
    id: "faq-2",
    question: "How does the 30-day premium return policy work?",
    answer: "If you are not completely satisfied with your premium electronics purchase, you can return it within 30 days of delivery for a full refund or exchange. The item must be returned in its original, unopened packaging, along with all accessories and documentation. We provide prepaid return shipping labels."
  },
  {
    id: "faq-3",
    question: "Do your products come with an international warranty?",
    answer: "Yes, all products sold on our platform include a minimum 1-year comprehensive manufacturer's warranty. Many premium models feature an extended 2-year warranty. The warranty covers any manufacturing defect or performance failure under standard usage conditions."
  },
  {
    id: "faq-4",
    question: "Can I track my order status in real-time?",
    answer: "Absolutely. Once your order is processed, a unique tracking code (e.g. TRK-XXXXXXXXXX) is registered. You can enter this code in our 'Track Order' portal to check live processing updates, shipping dispatch status, and expected arrival timestamps."
  },
  {
    id: "faq-5",
    question: "What secure payment methods do you support?",
    answer: "We support major credit cards (Visa, MasterCard, American Express), digital wallets (Apple Pay, Google Pay, PayPal), and flexible financing terms including EMI options for qualifying products. All transactions are encrypted utilizing standard SSL/TLS 256-bit protocol."
  }
];
