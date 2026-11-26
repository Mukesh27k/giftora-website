export type CategoryId = 'all' | 'personalized' | 'hampers' | 'occasion'

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Gifts' },
  { id: 'personalized', label: 'Personalized Gifts' },
  { id: 'hampers', label: 'Luxury Hampers' },
  { id: 'occasion', label: 'Occasion Gifts' },
]

export type Product = {
  id: string
  name: string
  description: string
  details: string[]
  price: number
  category: Exclude<CategoryId, 'all'>
  image: string
  alt: string
}

export const products: Product[] = [
  {
    id: 'signature-gift-box',
    name: 'The Signature Gift Box',
    description: 'Our iconic burgundy keepsake box, hand-tied with champagne silk and filled with curated treasures.',
    details: ['Rigid burgundy keepsake box', 'Hand-tied champagne silk ribbon', 'Handwritten note card included'],
    price: 3499,
    category: 'occasion',
    image: '/images/signature-gift-box.png',
    alt: 'Burgundy gift box tied with a champagne gold satin bow on ivory linen',
  },
  {
    id: 'memory-frame',
    name: 'Personalized Memory Frame',
    description: 'A brushed-gold frame for the photograph that matters most, engraved with your words.',
    details: ['Brushed gold-finish metal frame', 'Custom engraving up to 40 characters', 'Archival print of your photo'],
    price: 2299,
    category: 'personalized',
    image: '/images/memory-frame.png',
    alt: 'Gold photo frame holding a black and white family photograph beside dried flowers',
  },
  {
    id: 'golden-moments-hamper',
    name: 'Golden Moments Hamper',
    description: 'A generous woven hamper of artisan chocolates, candles and celebratory treats.',
    details: ['Handwoven keepsake basket', 'Artisan chocolates and gourmet treats', 'Scented burgundy candles'],
    price: 6999,
    category: 'hampers',
    image: '/images/golden-hamper.png',
    alt: 'Woven gift hamper filled with gold-foil chocolates, candles and macarons',
  },
  {
    id: 'custom-name-mug',
    name: 'Custom Name Mug',
    description: 'Matte ivory ceramic with a hand-finished gold monogram and rim. Their morning ritual, elevated.',
    details: ['Matte ivory ceramic, 350 ml', 'Gold monogram or name', 'Presented in a signature box'],
    price: 899,
    category: 'personalized',
    image: '/images/name-mug.png',
    alt: 'Ivory ceramic mug with a gold script monogram and gold rim',
  },
  {
    id: 'chocolate-indulgence-box',
    name: 'Chocolate Indulgence Box',
    description: 'Sixteen artisan truffles and gold-dusted pralines, nestled in a gold-lined burgundy case.',
    details: ['16 handcrafted truffles', 'Gold-lined burgundy case', 'Eggless options available'],
    price: 1899,
    category: 'hampers',
    image: '/images/chocolate-box.png',
    alt: 'Open burgundy chocolate box with rows of artisan truffles and gold-dusted pralines',
  },
  {
    id: 'celebration-collection',
    name: 'The Celebration Collection',
    description: 'A tiered trio of keepsake boxes for milestone birthdays, anniversaries and grand occasions.',
    details: ['Three nested keepsake boxes', 'Curated celebration treats', 'Personalized gift tag'],
    price: 8499,
    category: 'occasion',
    image: '/images/celebration-collection.png',
    alt: 'Stacked burgundy and ivory gift boxes with gold ribbons and gold confetti',
  },
]

export const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
