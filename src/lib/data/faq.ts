export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const faqCategories = ['Ordering', 'Shipping', 'Products', 'Returns'] as const;

export const faqItems: FAQItem[] = [
  // Ordering
  {
    id: 1,
    question: 'How do I place an order?',
    answer: 'You can place an order directly through WhatsApp by clicking the "Order via WhatsApp" button on any product page. Simply send us the product name and your details, and we\'ll handle the rest!',
    category: 'Ordering',
  },
  {
    id: 2,
    question: 'What payment methods do you accept?',
    answer: 'We accept Cash on Delivery (COD), JazzCash, EasyPaisa, and bank transfers. Payment details will be shared when you place your order via WhatsApp.',
    category: 'Ordering',
  },
  {
    id: 3,
    question: 'Can I order multiple fragrances at once?',
    answer: 'Absolutely! You can order as many fragrances as you like. We also offer bundle deals — ask us on WhatsApp for current promotions and combo offers.',
    category: 'Ordering',
  },

  // Shipping
  {
    id: 4,
    question: 'How long does delivery take?',
    answer: 'We deliver within 2-4 business days across major cities in Pakistan. Remote areas may take 4-7 business days. You\'ll receive a tracking number once your order is dispatched.',
    category: 'Shipping',
  },
  {
    id: 5,
    question: 'Do you offer free shipping?',
    answer: 'Yes! We offer free shipping on orders above PKR 5,000. For orders below this amount, a flat delivery fee of PKR 200 is applied.',
    category: 'Shipping',
  },
  {
    id: 6,
    question: 'Do you deliver internationally?',
    answer: 'Currently, we ship within Pakistan only. International shipping will be available soon — follow us on Instagram @ahajfragrance for updates!',
    category: 'Shipping',
  },

  // Products
  {
    id: 7,
    question: 'What size are your perfume bottles?',
    answer: 'All our fragrances come in 50ML Eau de Parfum (EDP) bottles. EDP has a higher concentration of fragrance oils, giving you better longevity and sillage.',
    category: 'Products',
  },
  {
    id: 8,
    question: 'How long do your fragrances last?',
    answer: 'Our EDP formulations are designed for excellent longevity, typically lasting 6-10 hours depending on your skin type, the weather, and the specific fragrance. Woody and oriental scents tend to last longest.',
    category: 'Products',
  },
  {
    id: 9,
    question: 'Are these original or inspired fragrances?',
    answer: 'Our fragrances are inspired by popular luxury brands. Each scent is carefully crafted to capture the essence of the original while offering premium quality at an accessible price point.',
    category: 'Products',
  },
  {
    id: 10,
    question: 'Are your fragrances suitable for sensitive skin?',
    answer: 'Our fragrances are made with skin-safe ingredients. However, if you have very sensitive skin, we recommend doing a patch test first. Apply a small amount on your wrist and wait 24 hours.',
    category: 'Products',
  },

  // Returns
  {
    id: 11,
    question: 'What is your return policy?',
    answer: 'We accept returns within 7 days of delivery if the product is unused, sealed, and in its original packaging. Contact us on WhatsApp to initiate a return.',
    category: 'Returns',
  },
  {
    id: 12,
    question: 'What if I receive a damaged product?',
    answer: 'If your product arrives damaged, please contact us immediately on WhatsApp with photos of the damage. We\'ll arrange a free replacement right away — your satisfaction is our priority.',
    category: 'Returns',
  },
  {
    id: 13,
    question: 'Can I exchange a fragrance?',
    answer: 'Yes, exchanges are available within 7 days if the product is sealed and unused. Simply reach out to us on WhatsApp and we\'ll guide you through the process.',
    category: 'Returns',
  },
];
