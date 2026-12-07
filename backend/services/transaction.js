import mongoose from 'mongoose'

let transactionSupport = null

async function supportsTransactions() {
  if (transactionSupport !== null) return transactionSupport
  try {
    const client = mongoose.connection.getClient()
    const hello = await client.db('admin').command({ hello: 1 })
    transactionSupport = Boolean(hello.setName) || hello.msg === 'isdbgrid'
  } catch {
    transactionSupport = false
  }
  return transactionSupport
}

export async function hasTransactionSupport() {
  return supportsTransactions()
}

/**
 * Run work in a MongoDB transaction when the deployment supports one (Atlas or
 * any replica set). A standalone local server falls back to the same
 * conditional writes, which is what the memory-server tests use.
 */
export async function withTransaction(work) {
  if (!(await supportsTransactions())) return work(null)

  const session = await mongoose.startSession()
  try {
    let result
    await session.withTransaction(
      async () => {
        result = await work(session)
      },
      {
        readConcern: { level: 'snapshot' },
        writeConcern: { w: 'majority' }
      }
    )
    return result
  } finally {
    await session.endSession()
  }
}
