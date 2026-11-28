export type Product = {
  id: string;
  name: string;
  category: string;
  origin: string;
  description: string;
  grades: string;
  packaging: string;
  image: string;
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
    category: 'Coffee',
    origin: 'Karnataka, India',
    description: 'Refined character. A beautifully balanced cup from India’s shaded coffee hills.',
    grades: 'Plantation A / AA / AB',
    packaging: '60 kg jute bags · optional protective lining',
    image: photos.arabica,
  },
  {
    id: 'robusta',
    name: 'Indian Robusta Coffee',
    category: 'Coffee',
    origin: 'Karnataka, India',
    description: 'Full-bodied, bold and distinctive. Carefully sourced for depth and consistency.',
    grades: 'Cherry AA / AB',
    packaging: '60 kg jute bags · custom packing on request',
    image: photos.robusta,
  },
  {
    id: 'cardamom',
    name: 'Green Cardamom',
    category: 'Cardamom',
    origin: 'South India',
    description: 'Vibrant green pods. An unmistakable fragrance, selected with care.',
    grades: '6 mm / 7 mm / 8 mm',
    packaging: 'Food-grade bags and cartons',
    image: photos.cardamom,
  },
  {
    id: 'spices',
    name: 'South Indian Spices',
    category: 'Other Spices',
    origin: 'South India',
    description: 'A world of flavour, sourced to your exact origin and quality requirements.',
    grades: 'Buyer-specific grades and varieties',
    packaging: 'Export-standard · custom packaging',
    image: photos.spices,
  },
];
