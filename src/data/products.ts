export interface Product {
  id: string;
  name: string;
  price: number;
  sizes: string[];
  description: string;
  images: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'rebel-yell',
    name: 'Rebel Yell',
    price: 1290,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Oversised box-fit tank with a hand-screened chest graphic. Heavyweight 240 GSM cotton that drapes like concrete and feels like a cloud.',
    images: [
      'https://images.pexels.com/photos/2315313/pexels-photo-2315313.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/2315197/pexels-photo-2315197.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/15553973/pexels-photo-15553973.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'static-noise',
    name: 'Static Noise',
    price: 1490,
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A glitch-core print layered across the back. Boxy fit, dropped shoulders, and a ribbed crew neck that holds its shape wash after wash.',
    images: [
      'https://images.pexels.com/photos/13640870/pexels-photo-13640870.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/12922554/pexels-photo-12922554.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/15123764/pexels-photo-15123764.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'midnight-shift',
    name: 'Midnight Shift',
    price: 1390,
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'All-black everything. Tonal screen print that only shows under direct light. For the ones who move in silence.',
    images: [
      'https://images.pexels.com/photos/13046261/pexels-photo-13046261.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/7236438/pexels-photo-7236438.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/9985771/pexels-photo-9985771.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'blank-canvas',
    name: 'Blank Canvas',
    price: 890,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'No logos. No noise. Just a perfectly cut heavyweight tank in raw white. The foundation piece for every fit you build.',
    images: [
      'https://images.pexels.com/photos/37704849/pexels-photo-37704849.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/37704838/pexels-photo-37704838.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/37704841/pexels-photo-37704841.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'sun-lit',
    name: 'Sun Lit',
    price: 990,
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Warm light, clean lines. A relaxed-fit tank in natural cotton with a subtle sun-faded wash that looks lived-in from day one.',
    images: [
      'https://images.pexels.com/photos/37704845/pexels-photo-37704845.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/37704842/pexels-photo-37704842.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/37704840/pexels-photo-37704840.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'folding-cube',
    name: 'Folding Cube',
    price: 1090,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'A study in geometry and drape. Mint-toned heavyweight cotton with a structured shoulder and a soft, broken-in hand feel.',
    images: [
      'https://images.pexels.com/photos/34156905/pexels-photo-34156905.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/34156907/pexels-photo-34156907.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/18265937/pexels-photo-18265937.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'loud-mouth',
    name: 'Loud Mouth',
    price: 1190,
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A massive typographic back print that says exactly what you would not. Bold, condensed, and unapologetically loud.',
    images: [
      'https://images.pexels.com/photos/10556783/pexels-photo-10556783.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/16131088/pexels-photo-16131088.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/11798709/pexels-photo-11798709.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'statement-piece',
    name: 'Statement Piece',
    price: 1290,
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'Oversized kinetic type that wraps from front to back. Each tank is individually screen-printed, so no two are exactly alike.',
    images: [
      'https://images.pexels.com/photos/16048177/pexels-photo-16048177.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/13769364/pexels-photo-13769364.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/3053824/pexels-photo-3053824.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'manifesto',
    name: 'Manifesto',
    price: 1390,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Wear your thesis. A dense editorial-style print across the chest and back. For the ones who treat a tank top like a billboard.',
    images: [
      'https://images.pexels.com/photos/12644737/pexels-photo-12644737.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/11931374/pexels-photo-11931374.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/14823052/pexels-photo-14823052.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'wildflower',
    name: 'Wildflower',
    price: 1190,
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'A botanical line-art print inspired by overgrown city edges. Soft cotton-modal blend with a slightly cropped, relaxed fit.',
    images: [
      'https://images.pexels.com/photos/20467325/pexels-photo-20467325.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/14666449/pexels-photo-14666449.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/14666496/pexels-photo-14666496.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'cotton-fields',
    name: 'Cotton Fields',
    price: 990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Earthy tones, raw texture. A garment-dyed tank in sage and stone with a nature-pressed print across the back panel.',
    images: [
      'https://images.pexels.com/photos/18265935/pexels-photo-18265935.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/11100267/pexels-photo-11100267.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/8408556/pexels-photo-8408556.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
  {
    id: 'concrete-garden',
    name: 'Concrete Garden',
    price: 1490,
    sizes: ['M', 'L', 'XL', 'XXL'],
    description:
      'Where the city meets the soil. A layered photo-print of vines breaking through cracked concrete. Oversized, heavyweight, built to last.',
    images: [
      'https://images.pexels.com/photos/18131912/pexels-photo-18131912.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/21926928/pexels-photo-21926928.jpeg?auto=compress&cs=tinysrgb&h=900',
      'https://images.pexels.com/photos/31849436/pexels-photo-31849436.jpeg?auto=compress&cs=tinysrgb&h=900',
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

// Placeholder — swap this for your real WhatsApp number (country code + number, no +).
export const WHATSAPP_NUMBER = '91XXXXXXXXXX';
