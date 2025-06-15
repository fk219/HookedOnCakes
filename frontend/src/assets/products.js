export const products = [
  // Cakes Category
  {
    _id: 'cake001',
    name: 'Dark Chocolate Truffle Cake',
    description: 'A rich and decadent dark chocolate cake layered with chocolate ganache and decorated with chocolate shavings.',
    price: 280,
    category: 'Cakes',
    subCategory: 'Chocolate',
    sizes: {
      '1/2 Kg': {
        price: 280,
        portion: 16,
        weight: '1/2 Kg',
        serves: '4-6 People'
      },
      '01 Kg': {
        price: 500,
        portion: 24,
        weight: '1 Kg',
        serves: '6-8 People'
      },
      "02 Kg's": {
        price: 900,
        portion: 32,
        weight: '2 Kg',
        serves: '10-12 People'
      },
      "05 Kg's": {
        price: 2000,
        portion: 50,
        weight: '5 Kg',
        serves: '12-25 People'
      }
    },
    date: 1716634345448,
    isEggless: false,
    flavour: 'Chocolate',
    Shape: ['Round', 'Heart', 'Square'],
    crumbFlavor: ['Chocolate', 'Vanilla'],
    bestseller: true,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'cake002',
    name: 'Classic Vanilla Bean Cake',
    description: 'Light and fluffy vanilla cake with real vanilla bean, layered with vanilla buttercream frosting.',
    price: 250,
    category: 'Cakes',
    subCategory: 'Vanilla',
    sizes: {
      '1/2 Kg': {
        price: 250,
        portion: 16,
        weight: '1/2 Kg',
        serves: '4-6 People'
      },
      '01 Kg': {
        price: 450,
        portion: 24,
        weight: '1 Kg',
        serves: '6-8 People'
      },
      "02 Kg's": {
        price: 850,
        portion: 32,
        weight: '2 Kg',
        serves: '10-12 People'
      },
      "05 Kg's": {
        price: 1800,
        portion: 50,
        weight: '5 Kg',
        serves: '12-25 People'
      }
    },
    date: 1716634345449,
    isEggless: false,
    flavour: 'Vanilla',
    Shape: ['Round', 'Square'],
    crumbFlavor: ['Vanilla'],
    bestseller: false,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'cake003',
    name: 'Fresh Strawberry Delight',
    description: 'Fresh strawberry cake with real fruit pieces, topped with strawberry compote and whipped cream.',
    price: 300,
    category: 'Cakes',
    subCategory: 'Fruit',
    sizes: {
      '1/2 Kg': {
        price: 300,
        portion: 16,
        weight: '1/2 Kg',
        serves: '4-6 People'
      },
      '01 Kg': {
        price: 550,
        portion: 24,
        weight: '1 Kg',
        serves: '6-8 People'
      },
      "02 Kg's": {
        price: 1000,
        portion: 32,
        weight: '2 Kg',
        serves: '10-12 People'
      },
      "05 Kg's": {
        price: 2200,
        portion: 50,
        weight: '5 Kg',
        serves: '12-25 People'
      }
    },
    date: 1716634345450,
    isEggless: true,
    flavour: 'Strawberry',
    Shape: ['Round', 'Heart'],
    crumbFlavor: ['Vanilla', 'Strawberry'],
    bestseller: true,
    Allergens: 'Wheat, Milk',
    Serves: []
  },
  {
    _id: 'cake004',
    name: 'Triple Chocolate Mousse',
    description: 'Three layers of chocolate mousse - dark, milk, and white chocolate - on a chocolate sponge base.',
    price: 320,
    category: 'Cakes',
    subCategory: 'Chocolate',
    sizes: {
      '1/2 Kg': {
        price: 320,
        portion: 16,
        weight: '1/2 Kg',
        serves: '4-6 People'
      },
      '01 Kg': {
        price: 580,
        portion: 24,
        weight: '1 Kg',
        serves: '6-8 People'
      },
      "02 Kg's": {
        price: 1100,
        portion: 32,
        weight: '2 Kg',
        serves: '10-12 People'
      },
      "05 Kg's": {
        price: 2500,
        portion: 50,
        weight: '5 Kg',
        serves: '12-25 People'
      }
    },
    date: 1716634345451,
    isEggless: false,
    flavour: 'Chocolate',
    Shape: ['Round'],
    crumbFlavor: ['Chocolate'],
    bestseller: true,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'cake005',
    name: 'French Vanilla Raspberry',
    description: 'Delicate vanilla cake filled with raspberry preserve and topped with fresh raspberries.',
    price: 290,
    category: 'Cakes',
    subCategory: 'Vanilla',
    sizes: {
      '1/2 Kg': {
        price: 290,
        portion: 16,
        weight: '1/2 Kg',
        serves: '4-6 People'
      },
      '01 Kg': {
        price: 520,
        portion: 24,
        weight: '1 Kg',
        serves: '6-8 People'
      },
      "02 Kg's": {
        price: 950,
        portion: 32,
        weight: '2 Kg',
        serves: '10-12 People'
      },
      "05 Kg's": {
        price: 2100,
        portion: 50,
        weight: '5 Kg',
        serves: '12-25 People'
      }
    },
    date: 1716634345452,
    isEggless: false,
    flavour: 'Vanilla',
    Shape: ['Round', 'Square'],
    crumbFlavor: ['Vanilla'],
    bestseller: false,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },

  // Donuts Category
  {
    _id: 'donut001',
    name: 'Classic Chocolate Glazed',
    description: 'Traditional ring donut with rich chocolate glaze and chocolate sprinkles.',
    price: 60,
    category: 'Donuts',
    subCategory: 'Chocolate',
    sizes: {
      'Single': {
        price: 60,
        portion: 1,
        weight: '80g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 330,
        portion: 6,
        weight: '480g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 600,
        portion: 12,
        weight: '960g',
        serves: '12 People'
      }
    },
    date: 1716634345453,
    isEggless: false,
    flavour: 'Chocolate',
    Shape: ['Ring'],
    crumbFlavor: ['Vanilla'],
    bestseller: true,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'donut002',
    name: 'Vanilla Bean Filled',
    description: 'Soft donut filled with vanilla bean custard and dusted with powdered sugar.',
    price: 65,
    category: 'Donuts',
    subCategory: 'Vanilla',
    sizes: {
      'Single': {
        price: 65,
        portion: 1,
        weight: '90g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 360,
        portion: 6,
        weight: '540g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 650,
        portion: 12,
        weight: '1080g',
        serves: '12 People'
      }
    },
    date: 1716634345454,
    isEggless: false,
    flavour: 'Vanilla',
    Shape: ['Round'],
    crumbFlavor: ['Vanilla'],
    bestseller: false,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'donut003',
    name: 'Mixed Berry Filled',
    description: 'Fresh donut filled with mixed berry compote and topped with berry glaze.',
    price: 70,
    category: 'Donuts',
    subCategory: 'Fruit',
    sizes: {
      'Single': {
        price: 70,
        portion: 1,
        weight: '90g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 390,
        portion: 6,
        weight: '540g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 700,
        portion: 12,
        weight: '1080g',
        serves: '12 People'
      }
    },
    date: 1716634345455,
    isEggless: true,
    flavour: 'Mixed Berry',
    Shape: ['Round'],
    crumbFlavor: ['Vanilla'],
    bestseller: true,
    Allergens: 'Wheat, Milk',
    Serves: []
  },
  {
    _id: 'donut004',
    name: 'Triple Chocolate',
    description: 'Chocolate donut with chocolate filling and chocolate ganache topping.',
    price: 75,
    category: 'Donuts',
    subCategory: 'Chocolate',
    sizes: {
      'Single': {
        price: 75,
        portion: 1,
        weight: '100g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 420,
        portion: 6,
        weight: '600g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 750,
        portion: 12,
        weight: '1200g',
        serves: '12 People'
      }
    },
    date: 1716634345456,
    isEggless: false,
    flavour: 'Chocolate',
    Shape: ['Round'],
    crumbFlavor: ['Chocolate'],
    bestseller: true,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'donut005',
    name: 'Vanilla Sprinkle',
    description: 'Classic vanilla glazed donut covered in rainbow sprinkles.',
    price: 60,
    category: 'Donuts',
    subCategory: 'Vanilla',
    sizes: {
      'Single': {
        price: 60,
        portion: 1,
        weight: '80g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 330,
        portion: 6,
        weight: '480g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 600,
        portion: 12,
        weight: '960g',
        serves: '12 People'
      }
    },
    date: 1716634345457,
    isEggless: false,
    flavour: 'Vanilla',
    Shape: ['Ring'],
    crumbFlavor: ['Vanilla'],
    bestseller: false,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },

  // Brownies Category
  {
    _id: 'brownie001',
    name: 'Classic Fudge Brownie',
    description: 'Rich, dense chocolate brownie with a fudgy center.',
    price: 50,
    category: 'Brownies',
    subCategory: 'Chocolate',
    sizes: {
      'Single': {
        price: 50,
        portion: 1,
        weight: '70g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 270,
        portion: 6,
        weight: '420g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 500,
        portion: 12,
        weight: '840g',
        serves: '12 People'
      }
    },
    date: 1716634345458,
    isEggless: false,
    flavour: 'Chocolate',
    Shape: ['Square'],
    crumbFlavor: ['Chocolate'],
    bestseller: true,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'brownie002',
    name: 'Vanilla Blondie',
    description: 'Buttery vanilla brownie with white chocolate chips.',
    price: 55,
    category: 'Brownies',
    subCategory: 'Vanilla',
    sizes: {
      'Single': {
        price: 55,
        portion: 1,
        weight: '70g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 300,
        portion: 6,
        weight: '420g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 550,
        portion: 12,
        weight: '840g',
        serves: '12 People'
      }
    },
    date: 1716634345459,
    isEggless: false,
    flavour: 'Vanilla',
    Shape: ['Square'],
    crumbFlavor: ['Vanilla'],
    bestseller: false,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'brownie003',
    name: 'Raspberry Swirl Brownie',
    description: 'Dark chocolate brownie with fresh raspberry swirl and white chocolate chunks.',
    price: 60,
    category: 'Brownies',
    subCategory: 'Fruit',
    sizes: {
      'Single': {
        price: 60,
        portion: 1,
        weight: '70g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 330,
        portion: 6,
        weight: '420g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 600,
        portion: 12,
        weight: '840g',
        serves: '12 People'
      }
    },
    date: 1716634345460,
    isEggless: true,
    flavour: 'Raspberry',
    Shape: ['Square'],
    crumbFlavor: ['Chocolate'],
    bestseller: true,
    Allergens: 'Wheat, Milk',
    Serves: []
  },
  {
    _id: 'brownie004',
    name: 'Triple Chocolate Chunk',
    description: 'Decadent brownie with dark, milk, and white chocolate chunks throughout.',
    price: 65,
    category: 'Brownies',
    subCategory: 'Chocolate',
    sizes: {
      'Single': {
        price: 65,
        portion: 1,
        weight: '75g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 360,
        portion: 6,
        weight: '450g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 650,
        portion: 12,
        weight: '900g',
        serves: '12 People'
      }
    },
    date: 1716634345461,
    isEggless: false,
    flavour: 'Chocolate',
    Shape: ['Square'],
    crumbFlavor: ['Chocolate'],
    bestseller: true,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  },
  {
    _id: 'brownie005',
    name: 'Vanilla Cream Cheese Brownie',
    description: 'Classic chocolate brownie swirled with vanilla cream cheese for a marbled effect.',
    price: 70,
    category: 'Brownies',
    subCategory: 'Vanilla',
    sizes: {
      'Single': {
        price: 70,
        portion: 1,
        weight: '80g',
        serves: '1 Person'
      },
      'Box of 6': {
        price: 390,
        portion: 6,
        weight: '480g',
        serves: '6 People'
      },
      'Box of 12': {
        price: 700,
        portion: 12,
        weight: '960g',
        serves: '12 People'
      }
    },
    date: 1716634345462,
    isEggless: false,
    flavour: 'Vanilla',
    bestseller: false,
    Allergens: 'Egg, Wheat, Milk',
    Serves: []
  }
];