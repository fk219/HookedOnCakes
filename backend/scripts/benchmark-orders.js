/**
 * Measures the order endpoint against an in-process API and a disposable Mongo
 * server. Run from backend/: `npm run bench:orders`.
 */
process.env.NODE_ENV = 'test'
process.env.JWT_SECRET = process.env.JWT_SECRET || 'hookedoncakes-bench-secret'
process.env.MONGO_URI = 'mongodb://127.0.0.1:27019/hookedoncakes_bench'
process.env.DEFAULT_SIZE_STOCK = '20000'

import { performance } from 'node:perf_hooks'
import { MongoMemoryServer } from 'mongodb-memory-server'
import mongoose from 'mongoose'

const ORDERS = Math.max(10, Number(process.env.BENCH_ORDERS || 200))
const CONCURRENCY = Math.max(1, Number(process.env.BENCH_CONCURRENCY || 20))
const WARMUP = Math.max(0, Number(process.env.BENCH_WARMUP || 10))

const mongod = await MongoMemoryServer.create()
await mongoose.connect(mongod.getUri('hookedoncakes_bench'))

const { default: app } = await import('../server.js')
const { default: productModel } = await import('../models/productModel.js')
const { ensureInventoryForProduct } = await import('../services/inventoryService.js')
const { default: orderModel } = await import('../models/orderModel.js')

const product = await productModel.create({
  name: 'Benchmark Cake',
  description: 'A product used by the order load test.',
  images: ['https://example.test/bench.jpg'],
  category: 'Cakes',
  sizes: {
    '1 Kg': { price: 500, portion: 6, weight: '1 kg', serves: '6' }
  },
  date: Date.now()
})
await ensureInventoryForProduct(product)

const server = await new Promise((resolve) => {
  const instance = app.listen(0, () => resolve(instance))
})
const { port } = server.address()
const base = `http://127.0.0.1:${port}`

const register = await fetch(`${base}/api/user/register`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Bench Shopper',
    email: `bench-login-${Date.now()}@example.com`,
    password: 'BenchPass123!'
  })
})
const registerBody = await register.json()
const token = registerBody.token
if (!token) throw new Error(`Registration failed: ${JSON.stringify(registerBody)}`)

const address = {
  name: 'Bench Shopper',
  phone: '9876543210',
  addressLine1: '12 Bench Street',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001'
}

const place = async () => {
  const started = performance.now()
  const response = await fetch(`${base}/api/order/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      items: [{ productId: String(product._id), size: '1 Kg', qty: 1 }],
      address,
      paymentMethod: 'cod'
    })
  })
  const elapsed = performance.now() - started
  return { status: response.status, elapsed }
}

for (let index = 0; index < WARMUP; index += 1) {
  await place()
}

const latencies = []
const statuses = {}
let cursor = 0

const worker = async () => {
  while (cursor < ORDERS) {
    cursor += 1
    const result = await place()
    latencies.push(result.elapsed)
    statuses[result.status] = (statuses[result.status] || 0) + 1
  }
}

const startedAt = performance.now()
await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))
const durationMs = performance.now() - startedAt

latencies.sort((left, right) => left - right)
const percentile = (value) => {
  const index = Math.min(latencies.length - 1, Math.ceil((value / 100) * latencies.length) - 1)
  return latencies[index]
}

const orderCount = await orderModel.countDocuments({})
const throughput = (ORDERS / durationMs) * 1000

console.log(JSON.stringify({
  orders: ORDERS,
  concurrency: CONCURRENCY,
  warmup: WARMUP,
  durationMs: Number(durationMs.toFixed(2)),
  throughputPerSecond: Number(throughput.toFixed(2)),
  p50Ms: Number(percentile(50).toFixed(2)),
  p95Ms: Number(percentile(95).toFixed(2)),
  p99Ms: Number(percentile(99).toFixed(2)),
  statuses,
  persistedOrders: orderCount,
  expectedOrders: ORDERS + WARMUP,
  persistedMatches: orderCount === ORDERS + WARMUP
}, null, 2))

await new Promise((resolve) => server.close(resolve))
await mongoose.disconnect()
await mongod.stop()
