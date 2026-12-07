import inventoryModel from '../models/inventoryModel.js'

export const DEFAULT_SIZE_STOCK = Math.max(
  0,
  Number(process.env.DEFAULT_SIZE_STOCK || 20) || 20
)

const sizeEntries = (product) => {
  const sizes = product?.sizes
  if (!sizes) return []
  if (typeof sizes.entries === 'function') return Array.from(sizes.entries())
  return Object.entries(sizes)
}

/**
 * Make sure every size of a product has an inventory row. Existing rows are
 * left alone, so an admin stock change or a sale is never reset by a re-sync.
 */
export async function ensureInventoryForProduct(product) {
  const entries = sizeEntries(product)
  if (!entries.length) return

  await inventoryModel.bulkWrite(
    entries.map(([size]) => ({
      updateOne: {
        filter: { productId: product._id, size },
        update: { $setOnInsert: { stock: DEFAULT_SIZE_STOCK } },
        upsert: true
      }
    })),
    { ordered: false }
  )
}

export async function ensureInventoryForAllProducts(productModel) {
  const products = await productModel.find({}).select('sizes')
  for (const product of products) {
    await ensureInventoryForProduct(product)
  }
}

const lockOrder = (items) =>
  [...items].sort((left, right) => {
    const a = `${left.productId}:${left.size}`
    const b = `${right.productId}:${right.size}`
    return a.localeCompare(b)
  })

/**
 * Reserve one unit row at a time. If any line cannot be reserved, the lines
 * already taken are put back before the error is returned, so a failed order
 * never silently drains stock.
 */
export async function reserveItems(items, session = null) {
  const reserved = []
  const options = session ? { session } : {}

  const releaseReserved = async () => {
    if (!reserved.length) return
    await inventoryModel.bulkWrite(
      reserved.map(({ productId, size, qty }) => ({
        updateOne: {
          filter: { productId, size },
          update: { $inc: { stock: qty } }
        }
      })),
      options
    )
  }

  for (const item of lockOrder(items)) {
    // Existing catalogues predate the inventory collection. Create the row on
    // first use; the unique index makes a concurrent create lose cleanly.
    try {
      await inventoryModel.updateOne(
        { productId: item.productId, size: item.size },
        { $setOnInsert: { stock: DEFAULT_SIZE_STOCK } },
        { upsert: true, ...options }
      )
    } catch (error) {
      if (error?.code !== 11000) throw error
    }

    const updated = await inventoryModel.findOneAndUpdate(
      { productId: item.productId, size: item.size, stock: { $gte: item.qty } },
      { $inc: { stock: -item.qty } },
      { new: true, ...options }
    )

    if (!updated) {
      await releaseReserved()
      const error = new Error(
        item.label
          ? `Not enough stock for ${item.label} (${item.size})`
          : 'Not enough stock for this item'
      )
      error.statusCode = 409
      throw error
    }

    reserved.push(item)
  }

  return reserved
}

/**
 * Put stock back. Callers guard this with the order's restockedAt field so a
 * cancellation and a refund cannot restock the same order twice.
 */
export async function releaseItems(items, session = null) {
  if (!items?.length) return
  const options = session ? { session } : {}
  await inventoryModel.bulkWrite(
    items.map((item) => ({
      updateOne: {
        filter: { productId: item.productId, size: item.size },
        update: { $inc: { stock: item.qty } }
      }
    })),
    options
  )
}

export async function removeInventoryForProduct(productId) {
  await inventoryModel.deleteMany({ productId })
}

export async function listInventory(productModel) {
  const rows = await inventoryModel.find({}).sort({ productId: 1, size: 1 }).lean()
  const products = await productModel
    .find({ _id: { $in: rows.map((row) => row.productId) } })
    .select('name')
    .lean()
  const names = new Map(products.map((product) => [String(product._id), product.name]))

  return rows.map((row) => ({
    productId: String(row.productId),
    productName: names.get(String(row.productId)) || 'Unknown product',
    size: row.size,
    stock: row.stock,
    updatedAt: row.updatedAt
  }))
}

export async function setStock(productId, size, stock) {
  const value = Number(stock)
  if (!Number.isInteger(value) || value < 0) {
    const error = new Error('Stock must be a whole number of zero or more')
    error.statusCode = 400
    throw error
  }

  const updated = await inventoryModel.findOneAndUpdate(
    { productId, size },
    { $set: { stock: value } },
    { new: true }
  )
  if (!updated) {
    const error = new Error('Inventory row not found')
    error.statusCode = 404
    throw error
  }
  return updated
}
