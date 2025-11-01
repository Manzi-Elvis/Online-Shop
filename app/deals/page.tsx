"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, Star, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const deals = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    image: "/wireless-headphones.png",
    originalPrice: 390000,
    salePrice: 260000,
    discount: 33,
    rating: 4.8,
    reviews: 234,
    endsIn: "2 days",
    category: "Electronics",
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    image: "/smartwatch-display.jpg",
    originalPrice: 520000,
    salePrice: 390000,
    discount: 25,
    rating: 4.6,
    reviews: 189,
    endsIn: "1 day",
    category: "Electronics",
  },
  {
    id: 3,
    name: "Premium Running Shoes",
    image: "/running-shoes.jpg",
    originalPrice: 169000,
    salePrice: 117000,
    discount: 31,
    rating: 4.7,
    reviews: 456,
    endsIn: "3 days",
    category: "Fashion",
  },
  {
    id: 4,
    name: "Coffee Maker Deluxe",
    image: "/modern-coffee-maker.png",
    originalPrice: 117000,
    salePrice: 78000,
    discount: 33,
    rating: 4.5,
    reviews: 123,
    endsIn: "5 days",
    category: "Home",
  },
  {
    id: 5,
    name: "Designer Sunglasses",
    image: "/stylish-sunglasses.png",
    originalPrice: 91000,
    salePrice: 52000,
    discount: 43,
    rating: 4.9,
    reviews: 89,
    endsIn: "2 days",
    category: "Fashion",
  },
  {
    id: 6,
    name: "Yoga Mat Premium",
    image: "/rolled-yoga-mat.png",
    originalPrice: 65000,
    salePrice: 39000,
    discount: 40,
    rating: 4.6,
    reviews: 267,
    endsIn: "4 days",
    category: "Sports",
  },
]

export default function DealsPage() {
  const [wishlist, setWishlist] = useState<number[]>([])

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Special Deals</h1>
        <p className="text-muted-foreground text-lg">Limited time offers - grab them before they're gone!</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {deals.map((product) => (
          <Card key={product.id} className="group overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-square overflow-hidden">
                <Link href={`/product/${product.id}`}>
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </Link>
                <Badge className="absolute top-3 left-3 bg-red-600 hover:bg-red-700">{product.discount}% OFF</Badge>
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-3 right-3"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart className={`h-4 w-4 ${wishlist.includes(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2">
                  <Clock className="h-4 w-4 text-red-600" />
                  <span className="text-sm font-medium">Ends in {product.endsIn}</span>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <Badge variant="outline" className="mb-2">
                    {product.category}
                  </Badge>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-semibold hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                  </Link>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews})</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary">{product.salePrice.toLocaleString()} RWF</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground line-through">
                      {product.originalPrice.toLocaleString()} RWF
                    </span>
                    <span className="text-sm font-medium text-green-600">
                      Save {(product.originalPrice - product.salePrice).toLocaleString()} RWF
                    </span>
                  </div>
                </div>
                <Button className="w-full" asChild>
                  <a
                    href={`https://wa.me/250788123456?text=Hello%20MRE%20Mart,%20I%20want%20to%20buy%20${encodeURIComponent(product.name)}%20for%20${product.salePrice.toLocaleString()}%20RWF`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buy via WhatsApp
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
