export const ORDER_STATUSES = [
  'placed',
  'confirmed',
  'baking',
  'out_for_delivery',
  'delivered',
  'cancelled'
]

export const ORDER_TRANSITIONS = {
  placed: ['confirmed', 'cancelled'],
  confirmed: ['baking', 'cancelled'],
  baking: ['out_for_delivery'],
  out_for_delivery: ['delivered'],
  delivered: [],
  cancelled: []
}

export function canTransition(from, to) {
  return (ORDER_TRANSITIONS[from] || []).includes(to)
}

export function assertTransition(from, to) {
  if (!ORDER_STATUSES.includes(to)) {
    const error = new Error(`Unknown order status: ${to}`)
    error.statusCode = 400
    throw error
  }
  if (!canTransition(from, to)) {
    const error = new Error(`Order cannot move from ${from} to ${to}`)
    error.statusCode = 409
    throw error
  }
}
