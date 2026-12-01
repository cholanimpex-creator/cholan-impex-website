export type Product = {
  id: string;
  name: string;
  category: string;
  origin: string;
  region: string;
  description: string;
  grades: string;
  processingMethods: string;
  moistureContent: string;
  availableSizes?: string;
  specifications: string;
  packaging: string;
  moq: string;
  image: string;
  alt: string;
};

export const photos = {
  arabica: '/images/products/Raw%20Indian%20Arabica%20Coffee%20Beans.webp',
  robusta: '/images/products/Raw%20Indian%20Robusta%20Coffee%20Beans.webp',
  cardamom: '/images/products/Green_Cardamom.webp',
  spices: '/images/products/Spicies.webp',
};

export const products: Product[] = [
  {
    id: 'arabica',
    name: 'Indian Arabica Coffee',
    category: 'Indian Coffee',
    origin: 'India',
    region: 'Chikmagalur, Coorg & Hassan (Karnataka) · Western Ghats',
    description:
      'Shade grown Indian Arabica green coffee beans prized by European roasters for balanced acidity, clean body, and refined aromatic complexity.',
    grades: 'Plantation A / AA / AB / PB (Peaberry)',
    processingMethods: 'Washed (Wet-Processed) & Natural (Sun-Dried) · Cured & Optical Sorted',
    moistureContent: '10.5% – 12.0% max (confirmed per lot specification)',
    specifications:
      'Prepared to European Preparation (EP) standards with screen size sorting, defect grading, and pre shipment sample approval. EUDR traceability documentation discussed on request.',
    packaging: '60 kg export grade jute bags · optional GrainPro / hermetic inner lining',
    moq: 'LCL trial orders (from 1 MT) · 20 ft FCL (18 – 19.2 MT)',
    image: photos.arabica,
    alt: 'Raw Indian Arabica green coffee beans sourced from Karnataka estates for export',
  },
  {
    id: 'robusta',
    name: 'Indian Robusta Coffee',
    category: 'Indian Coffee',
    origin: 'India',
    region: 'Coorg, Chikmagalur (Karnataka) & Wayanad (Kerala)',
    description:
      'Full bodied, bold, and distinctively smooth Indian Robusta green coffee beans ideal for espresso blends and specialty instant coffee production.',
    grades: 'Robusta Cherry AA / AB · Robusta Parchment AB / PB',
    processingMethods: 'Natural (Cherry Sun-Dried) & Washed (Parchment) · Optical Sorted',
    moistureContent: '11.0% – 12.5% max (confirmed per lot specification)',
    specifications:
      'Dense beans with clean cup profile, low defect tolerance, and consistent roast performance. Pre shipment moisture and screen reports provided prior to container loading.',
    packaging: '60 kg export grade jute bags · optional protective inner lining or bulk container liner',
    moq: 'LCL trial orders (from 1 MT) · 20 ft FCL (18 – 19.2 MT)',
    image: photos.robusta,
    alt: 'Raw Indian Robusta green coffee beans prepared for international B2B export',
  },
  {
    id: 'cardamom',
    name: 'Green Cardamom',
    category: 'Cardamom',
    origin: 'India',
    region: 'Idukki (Cardamom Hills, Kerala) & Bodinayakanur (Tamil Nadu)',
    description:
      'Vibrant, aromatic Indian Green Cardamom pods harvested at peak maturity and cured to preserve deep emerald colour and high essential oil content.',
    grades: 'AGEB (Alleppey Green Extra Bold) · AGB (Bold) · AGS (Superior)',
    processingMethods: 'Controlled-temperature curing, machine cleaning, and colour/size grading',
    moistureContent: '10.0% – 11.0% max (export-safe moisture level)',
    availableSizes: '6 mm · 7 mm · 8 mm · 8.5 mm+ Bold',
    specifications:
      'High volatile oil aroma, uniform pod sizing, zero artificial colouring, and clean stalk-trimmed presentation tailored to European and Middle Eastern food grade standards.',
    packaging: '5 kg, 10 kg & 25 kg vacuum-packed pouches or food grade poly lined  cartons & jute',
    moq: 'Flexible LCL trial shipments (from 250 kg) · Full Container Loads (FCL)',
    image: photos.cardamom,
    alt: 'Vibrant South Indian green cardamom pods graded for international export',
  },
  {
    id: 'spices',
    name: 'South Indian Spices',
    category: 'Spices',
    origin: 'India',
    region: 'Kerala, Tamil Nadu & Karnataka Spice Belts',
    description:
      'Tellicherry black pepper, turmeric, cloves, nutmeg, and dry ginger sourced directly from South Indian spice belts to buyer specified grades.',
    grades: 'Whole & Custom Export Grades (ASTA / FAQ / Buyer-Specified)',
    processingMethods: 'Sun-dried, machine-cleaned, destoned, and graded to export specification',
    moistureContent: '10.0% – 12.0% max (varies by spice variety)',
    availableSizes: 'Whole pods, berries, fingers, or custom-graded cuts',
    specifications:
      'Sourced against buyer quality parameters with lab testing, phytosanitary certification, and origin traceability arranged per shipment.',
    packaging: '25 kg / 50 kg PP bags, multi-wall kraft paper bags, or custom export cartons',
    moq: 'Confirmed per spice variety and consolidation plan (LCL & FCL)',
    image: photos.spices,
    alt: 'Assorted South Indian export spices including black pepper and cloves',
  },
];
