import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  users: defineTable({
    username: v.string()
  }),
  products: defineTable({
    title: v.string(),
    description: v.string(),
    imageId: v.string(),
    price: v.number(),
    createdAt: v.number(),
    user: v.id("users")
  })
  .index("by_name", ["title"]),
  likes: defineTable({
    productID: v.id("products"),
    user: v.id("users"),
    value: v.union(v.literal(0), v.literal(1))
  })
  .index("by_product", ["productID"])
})
