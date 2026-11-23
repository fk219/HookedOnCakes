export const SIZES = [
  { id: 'half', label: '0.5 kg', serves: '4–6', tiers: 1 },
  { id: 'one', label: '1 kg', serves: '8–10', tiers: 2 },
];

export const FLAVOURS = [
  {
    id: 'chocolate',
    label: 'Dark chocolate',
    note: 'Cocoa sponge, ganache',
    sponge: '#3A2115',
    filling: '#8A5A38',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=1200',
    alt: 'Dark chocolate cake finished with glossy ganache and chocolate curls',
    price: { half: 650, one: 1200 },
  },
  {
    id: 'redvelvet',
    label: 'Red velvet',
    note: 'Cocoa crumb, cream cheese',
    sponge: '#7A2E36',
    filling: '#F0E4D2',
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=1200',
    alt: 'Red velvet layer cake with cream cheese frosting',
    price: { half: 700, one: 1300 },
  },
  {
    id: 'mango',
    label: 'Mango',
    note: 'Vanilla sponge, mango compote',
    sponge: '#E4C078',
    filling: '#F6E2B0',
    image: 'https://images.pexels.com/photos/9419867/pexels-photo-9419867.jpeg',
    alt: 'Mango mousse cake with a mirror glaze and a cut slice',
    price: { half: 680, one: 1250 },
  },
];

export const FINISHES = [
  {
    id: 'cocoa',
    label: 'Cocoa glaze',
    note: 'Bittersweet, mirror-smooth',
    color: '#4A2A19',
    top: '#653A23',
  },
  {
    id: 'ivory',
    label: 'Ivory buttercream',
    note: 'Silken, softly swirled',
    color: '#EDE0CB',
    top: '#F7EDDD',
  },
  {
    id: 'pistachio',
    label: 'Pistachio',
    note: 'Muted, nutty, matte',
    color: '#73805B',
    top: '#8A9870',
  },
  {
    id: 'berry',
    label: 'Berry',
    note: 'Deep wine, velvet finish',
    color: '#8F3D4A',
    top: '#A95360',
  },
];

export const getPrice = (sizeId, flavourId) => {
  const flavour = FLAVOURS.find((item) => item.id === flavourId) ?? FLAVOURS[0];
  return flavour.price[sizeId] ?? flavour.price.half;
};

export const formatPrice = (value) => `₹${Number(value).toLocaleString('en-IN')}`;
