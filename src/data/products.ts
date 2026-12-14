export type ProductCategory =
  | "Tees"
  | "Hoodies"
  | "Joggers"
  | "Caps"
  | "Native Wears";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ProductCategory;
  styleTag: string;
  sizes: string[];
  colors: string[];
  fabric: string;
  description: string;
  image: string;
  featured: boolean;
  isNativeWear: boolean;
  patternVariant: "grid" | "adire" | "chevron" | "monogram" | "stripe";
}

export const CATEGORIES: ProductCategory[] = [
  "Tees",
  "Hoodies",
  "Joggers",
  "Caps",
  "Native Wears",
];

export const products: Product[] = [
  // ── 8 STREETWEAR PRODUCTS ───────────────────────────────────────────────
  {
    id: "cc-tee-01",
    slug: "lagos-concrete-oversized-tee",
    name: "Lagos Concrete Oversized Tee",
    price: 38000,
    category: "Tees",
    styleTag: "Heavyweight Boxy Tee",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Obsidian Black", "Bone White"],
    fabric: "300GSM Combed Nigerian Cotton Jersey",
    description:
      "Cut with dropped shoulders and a structured mock-neck rib, the Lagos Concrete Oversized Tee brings architectural weight to everyday street uniforms. Finished with tonal high-density puff typography across the back.",
    image: "/images/streetwear-overshirts.jpg",
    featured: true,
    isNativeWear: false,
    patternVariant: "grid",
  },
  {
    id: "cc-tee-02",
    slug: "eko-nights-heavyweight-graphic-tee",
    name: "Eko Nights Heavyweight Graphic Tee",
    price: 42000,
    category: "Tees",
    styleTag: "Graphic Street Tee",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Charcoal Black", "Blaze Orange Accent"],
    fabric: "280GSM Enzyme-Washed Cotton",
    description:
      "Inspired by midnight expressways and neon-lit rooftops on Victoria Island. Soft vintage hand-feel with crisp blaze-orange chest insignia and an elongated relaxed drape.",
    image: "/images/streetwear-overshirts.jpg",
    featured: false,
    isNativeWear: false,
    patternVariant: "monogram",
  },
  {
    id: "cc-hoodie-01",
    slug: "abuja-dusk-boxy-hoodie",
    name: "Abuja Dusk Boxy Hoodie",
    price: 78000,
    category: "Hoodies",
    styleTag: "Double-Layer Fleece Hoodie",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Pitch Black", "Bone Contrast Stitch"],
    fabric: "480GSM Brushed Loopback French Terry",
    description:
      "Engineered for crisp Abuja evenings and late studio sessions. Features a double-lined structured hood without drawcords, heavyweight ribbed cuffs, and subtle orange bar-tack reinforcement.",
    image: "/images/streetwear-overshirts.jpg",
    featured: true,
    isNativeWear: false,
    patternVariant: "chevron",
  },
  {
    id: "cc-hoodie-02",
    slug: "culture-crest-zip-hoodie",
    name: "Culture Crest Zip Hoodie",
    price: 84000,
    category: "Hoodies",
    styleTag: "Cropped Heavy Zip Hoodie",
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Washed Onyx", "Raw Bone"],
    fabric: "460GSM Heavyweight Cotton Fleece",
    description:
      "Two-way antique gunmetal zip hoodie featuring our embroidered CC monogram crest on the chest and deep welt pockets. Designed to layer cleanly over heavyweight tees or tailored shirts.",
    image: "/images/streetwear-overshirts.jpg",
    featured: false,
    isNativeWear: false,
    patternVariant: "stripe",
  },
  {
    id: "cc-joggers-01",
    slug: "third-mainland-cargo-joggers",
    name: "Third Mainland Cargo Joggers",
    price: 68000,
    category: "Joggers",
    styleTag: "Utility Cargo Joggers",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Jet Black", "Graphite"],
    fabric: "340GSM Cotton Twill & Ripstop Trim",
    description:
      "Articulated knee paneling meets bellows cargo pockets with concealed magnetic flaps. Adjustable toggle hems let you switch effortlessly between stacked sneakers and clean tapered profiles.",
    image: "/images/streetwear-overshirts.jpg",
    featured: false,
    isNativeWear: false,
    patternVariant: "grid",
  },
  {
    id: "cc-joggers-02",
    slug: "studio-234-tapered-joggers",
    name: "Studio 234 Tapered Joggers",
    price: 62000,
    category: "Joggers",
    styleTag: "Heavyweight Fleece Joggers",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Obsidian Black", "Bone White"],
    fabric: "420GSM Organic Cotton Terry",
    description:
      "Tailored athletic silhouette with pintuck front seams that keep the drape sharp from flight lounge to city street. Finished with tipped bone-white drawcords and embroidered 234 badge.",
    image: "/images/streetwear-overshirts.jpg",
    featured: false,
    isNativeWear: false,
    patternVariant: "stripe",
  },
  {
    id: "cc-cap-01",
    slug: "cc-monogram-trucker-cap",
    name: "CC Monogram Trucker Cap",
    price: 25000,
    category: "Caps",
    styleTag: "Structured 5-Panel Cap",
    sizes: ["One Size"],
    colors: ["Black / Blaze Orange", "Black / Bone"],
    fabric: "Heavy Cotton Canvas & Breathable Mesh",
    description:
      "High-crown 5-panel silhouette crowned with raised 3D embroidery of the square CC monogram badge. Built with a curved visor, moisture-wicking sweatband, and snapback closure.",
    image: "/images/streetwear-overshirts.jpg",
    featured: false,
    isNativeWear: false,
    patternVariant: "monogram",
  },
  {
    id: "cc-cap-02",
    slug: "danfo-distressed-dad-cap",
    name: "Danfo Distressed Dad Cap",
    price: 24000,
    category: "Caps",
    styleTag: "Washed Unstructured Cap",
    sizes: ["One Size"],
    colors: ["Sun-Faded Black", "Ash Slate"],
    fabric: "100% Brushed Washed Cotton Twill",
    description:
      "Garment-dyed for a lived-in Lagos street patina with micro-distressing along the brim and tonal CASTRO CULTURE back embroidery. Adjustable brushed brass strap clasp.",
    image: "/images/streetwear-overshirts.jpg",
    featured: false,
    isNativeWear: false,
    patternVariant: "chevron",
  },

  // ── 8 NATIVE WEARS FOR MEN ──────────────────────────────────────────────
  {
    id: "cc-native-01",
    slug: "royal-senator-two-piece",
    name: "Royal Senator Two-Piece",
    price: 115000,
    category: "Native Wears",
    styleTag: "Senator",
    sizes: ["M", "L", "XL", "XXL", "Custom"],
    colors: ["Midnight Black", "Bone Piping"],
    fabric: "Italian Cashmere-Blend Wool",
    description:
      "Sharp architectural tailoring defines our flagship Senator ensemble. Features a concealed front placket, precision chest welt pocket with burnt-orange piping detail, and sharply creased trousers.",
    image: "/images/senator-white.jpg",
    featured: true,
    isNativeWear: true,
    patternVariant: "stripe",
  },
  {
    id: "cc-native-02",
    slug: "imperial-zaria-agbada-set",
    name: "Imperial Zaria Agbada Set",
    price: 245000,
    category: "Native Wears",
    styleTag: "Agbada",
    sizes: ["M", "L", "XL", "XXL", "Custom"],
    colors: ["Obsidian Black / Champagne Thread", "Ivory Bone"],
    fabric: "Heavyweight Senator Suiting & Hand-Guided Silk Embroidery",
    description:
      "Three-piece ceremonial power silhouette combining a sweeping draped Agbada outer robe, tailored inner Kaftan tunic, and tapered Sokoto trousers with traditional geometric chest embroidery.",
    image: "/images/agbada-white-blue.jpg",
    featured: true,
    isNativeWear: true,
    patternVariant: "adire",
  },
  {
    id: "cc-native-03",
    slug: "minimalist-obsidian-kaftan",
    name: "Minimalist Obsidian Kaftan",
    price: 98000,
    category: "Native Wears",
    styleTag: "Kaftan",
    sizes: ["S", "M", "L", "XL", "XXL", "Custom"],
    colors: ["Jet Black", "Charcoal"],
    fabric: "Breathable Textured Guinea Brocade",
    description:
      "Clean mandarin collar, side-slit hem mobility, and matte tonal buttoning create a refined modern Kaftan built for Friday prayers, gallery openings, and evening receptions.",
    image: "/images/lookbook-green-kaftan.jpg",
    featured: false,
    isNativeWear: true,
    patternVariant: "chevron",
  },
  {
    id: "cc-native-04",
    slug: "modern-eko-ankara-set",
    name: "Modern Eko Ankara Street Set",
    price: 89000,
    category: "Native Wears",
    styleTag: "Ankara",
    sizes: ["S", "M", "L", "XL", "XXL", "Custom"],
    colors: ["Black / Bone / Ember Print"],
    fabric: "100% Premium Waxed Nigerian Ankara Cotton",
    description:
      "Where Lagos streetwear cuts meet heritage wax print. Boxy camp-collar Ankara overshirt paired with relaxed drawstring trousers in an exclusive monochrome-and-ember geometric motif.",
    image: "/images/native-flatlay-collection.jpg",
    featured: false,
    isNativeWear: true,
    patternVariant: "adire",
  },
  {
    id: "cc-native-05",
    slug: "heritage-aso-oke-crown-tunic",
    name: "Heritage Aso-Oke Crown Tunic",
    price: 165000,
    category: "Native Wears",
    styleTag: "Aso-oke",
    sizes: ["M", "L", "XL", "XXL", "Custom"],
    colors: ["Onyx Weave / Metallic Rust"],
    fabric: "Hand-Loomed Nigerian Aso-Oke & Cotton Lining",
    description:
      "Woven by master artisans in Southwestern Nigeria and structured with breathable cotton lining. Delivers unmistakable textural authority with contemporary tailored shoulders and matching fila cap option.",
    image: "/images/assoke-brown-gold.jpg",
    featured: false,
    isNativeWear: true,
    patternVariant: "grid",
  },
  {
    id: "cc-native-06",
    slug: "classic-buba-and-sokoto-ensemble",
    name: "Classic Buba & Sokoto Ensemble",
    price: 105000,
    category: "Native Wears",
    styleTag: "Buba and Sokoto",
    sizes: ["S", "M", "L", "XL", "XXL", "Custom"],
    colors: ["Bone White", "Obsidian Black"],
    fabric: "Crisp Mercerized Cotton Damask",
    description:
      "Timeless Yoruba two-piece proportion re-engineered for modern movement—wide-sleeved Buba top with subtle neckline stitchwork paired with fluid drawstring Sokoto trousers.",
    image: "/images/lookbook-agbada-group.jpg",
    featured: false,
    isNativeWear: true,
    patternVariant: "monogram",
  },
  {
    id: "cc-native-07",
    slug: "embroidered-velvet-senator-set",
    name: "Embroidered Velvet Senator Set",
    price: 138000,
    category: "Native Wears",
    styleTag: "Senator",
    sizes: ["M", "L", "XL", "XXL", "Custom"],
    colors: ["Deep Onyx / Copper Stitch"],
    fabric: "Structured Micro-Velvet & Satin Trim",
    description:
      "Evening-ready Senator cut in rich matte micro-velvet with minimalist geometric neckline embroidery and tailored slim-straight trousers. Built to command weddings and red-carpet entrances.",
    image: "/images/senator-blue.jpg",
    featured: false,
    isNativeWear: true,
    patternVariant: "stripe",
  },
  {
    id: "cc-native-08",
    slug: "luxe-indigo-kaftan-and-cap",
    name: "Luxe Indigo Kaftan & Cap Set",
    price: 122000,
    category: "Native Wears",
    styleTag: "Kaftan",
    sizes: ["M", "L", "XL", "XXL", "Custom"],
    colors: ["Midnight Indigo", "Bone Embroidery"],
    fabric: "Polish Cotton Shadda & Contrast Thread",
    description:
      "Deep indigo-dyed Shadda cotton Kaftan complete with a coordinated structured Kufi cap. Crisp luster finish with breathable weave engineered for all-day Nigerian climate comfort.",
    image: "/images/lookbook-green-kaftan.jpg",
    featured: false,
    isNativeWear: true,
    patternVariant: "adire",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getNativeWearProducts(): Product[] {
  return products.filter((p) => p.isNativeWear);
}
