export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  product: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Ahmed R.',
    location: 'Karachi',
    rating: 5,
    text: "King's Legacy is absolutely incredible. I get compliments every single day at work. The longevity is insane — lasts 8+ hours easily. Best purchase I've made this year.",
    product: "King's Legacy",
  },
  {
    id: 2,
    name: 'Fatima S.',
    location: 'Lahore',
    rating: 5,
    text: "Midnight Orchid is my signature now. It's dark, mysterious, and so sophisticated. People always ask what I'm wearing. AHAJ quality is unmatched at this price point.",
    product: 'Midnight Orchid',
  },
  {
    id: 3,
    name: 'Hassan M.',
    location: 'Islamabad',
    rating: 5,
    text: "Wild Instinct smells exactly like the original but at a fraction of the price. My wife loves it. Already ordered three more fragrances. AHAJ is the real deal.",
    product: 'Wild Instinct',
  },
  {
    id: 4,
    name: 'Ayesha K.',
    location: 'Rawalpindi',
    rating: 5,
    text: "Vanilla Velvet is pure indulgence. The vanilla is so rich and warm without being overpowering. I've already recommended AHAJ to all my friends.",
    product: 'Vanilla Velvet',
  },
  {
    id: 5,
    name: 'Omar J.',
    location: 'Faisalabad',
    rating: 5,
    text: "Ocean Drift is the perfect summer scent. Fresh, clean, and long-lasting. I can't believe how good these fragrances are at this price. Ordering more soon!",
    product: 'Ocean Drift',
  },
  {
    id: 6,
    name: 'Sana A.',
    location: 'Multan',
    rating: 5,
    text: "Floral Grace is absolutely beautiful. It smells expensive and luxurious. The packaging is also very premium. Will definitely be a repeat customer!",
    product: 'Floral Grace',
  },
];
