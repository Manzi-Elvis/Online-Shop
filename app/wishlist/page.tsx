"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const initialWishlistItems = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    price: 129.99,
    originalPrice: 199.99,
    image: "/wireless-headphones.png",
    rating: 4.8,
    reviews: 234,
    badge: "Trending",
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    price: 299.99,
    originalPrice: 399.99,
    image: "/smartwatch-lifestyle.png",
    rating: 4.9,
    reviews: 567,
    badge: "Best Seller",
  },
  {
    id: 7,
    name: "Leather Wallet",
    price: 59.99,
    originalPrice: 89.99,
    image: "/leather-wallet.jpg",
    rating: 4.8,
    reviews: 289,
    badge: "Premium",
  },
  {
    id: 9,
    name: "Coffee Maker Deluxe",
    price: 149.99,
    originalPrice: 199.99,
    image: "/modern-coffee-maker.png",
    rating: 4.9,
    reviews: 512,
    badge: "Top Rated",
  },
]

export default function WishlistPage() {
  const [wishlistItems] = useState(initialWishlistItems)

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-6 p-8">
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                <Heart className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Your wishlist is empty</h2>
              <p className="text-muted-foreground">Save your favorite items for later!</p>
            </div>
            <Link href="/catalog">
              <Button size="lg">Browse Products</Button>
            </Link>
          </div>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">My Wishlist</h1>
            <p className="text-muted-foreground">{wishlistItems.length} items saved for later</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
