process.env.NODE_ENV = 'test'
process.env.PORT = process.env.E2E_PORT || '5100'
process.env.JWT_SECRET = process.env.JWT_SECRET || 'hookedoncakes-e2e-secret'
process.env.DEMO_EMAIL = 'demo@hookedoncakes.example'
process.env.DEMO_PASSWORD = 'CakeDemo123!'
process.env.FRONTEND_URL = 'http://localhost:5176'
process.env.CORS_ORIGINS = 'http://localhost:5176'
process.env.MONGOMS_STARTUP_TIMEOUT = '180000'

import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'

const mongod = await MongoMemoryServer.create()
await mongoose.connect(mongod.getUri('hookedoncakes_e2e'))

const { default: app } = await import('../server.js')
const { default: productModel } = await import('../models/productModel.js')
const { ensureDemoCustomer } = await import('../utils/demoAccounts.js')
const { ensureInventoryForAllProducts } = await import('../services/inventoryService.js')

const svg = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><rect width="800" height="1000" fill="#e8ddcf"/><circle cx="400" cy="470" r="220" fill="#543a14"/><circle cx="400" cy="440" r="180" fill="#8b5e34"/></svg>'
)
const image = `data:image/svg+xml;charset=utf-8,${svg}`

await productModel.deleteMany({})
await productModel.create([
  {
    name: 'Royal Chocolate Truffle',
    description: 'A rich chocolate truffle cake with glossy ganache and chocolate shavings.',
    category: 'Cakes',
    subCategory: 'Chocolate',
    images: [image],
    sizes: {
      '1/2 Kg': { price: 650, portion: 4, weight: '0.5 Kg', serves: '4-6 people' },
      '1 Kg': { price: 1200, portion: 8, weight: '1 Kg', serves: '8-10 people' }
    },
    isEggless: true,
    shape: ['Round', 'Heart'],
    crumbFlavor: ['Chocolate'],
    bestseller: true,
    allergens: 'Gluten, Milk, Soy',
    date: Date.now()
  },
  {
    name: 'Golden Glazed Classic',
    description: 'Soft donut rings dipped in a warm vanilla bean glaze.',
    category: 'Donuts',
    subCategory: 'Vanilla',
    images: [image],
    sizes: {
      '1/2 Kg': { price: 350, portion: 6, weight: '0.5 Kg', serves: 'Pack of 6' }
    },
    isEggless: true,
    shape: ['Ring'],
    crumbFlavor: ['Vanilla'],
    bestseller: true,
    allergens: 'Gluten, Milk',
    date: Date.now()
  },
  {
    name: 'Salted Caramel Fudge Brownie',
    description: 'Fudgy brownies marbled with salted caramel and flaky sea salt.',
    category: 'Brownies',
    subCategory: 'Chocolate',
    images: [image],
    sizes: {
      '1/2 Kg': { price: 450, portion: 6, weight: '0.5 Kg', serves: 'Pack of 6' },
      '1 Kg': { price: 850, portion: 12, weight: '1 Kg', serves: 'Pack of 12' }
    },
    isEggless: true,
    shape: ['Square'],
    crumbFlavor: ['Chocolate'],
    bestseller: false,
    allergens: 'Gluten, Milk',
    date: Date.now()
  }
])

await ensureDemoCustomer()
await ensureInventoryForAllProducts(productModel)

const server = app.listen(Number(process.env.PORT), () => {
  console.log(`HookedOnCakes E2E API on http://localhost:${process.env.PORT}`)
})

const shutdown = async () => {
  server.close()
  await mongoose.disconnect().catch(() => undefined)
  await mongod.stop().catch(() => undefined)
  process.exit(0)
}

process.on('SIGTERM', () => void shutdown())
process.on('SIGINT', () => void shutdown())
