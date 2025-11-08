import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  users: defineTable({
    usernameHash: v.string(),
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
    productId: v.id("products"),
    user: v.id("users"),
  })
  .index("by_product", ["productId"]).index("by_product_and_user", ["productId", "user"])
})
