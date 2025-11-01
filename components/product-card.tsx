"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviews: number
  category?: string
  badge?: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const phoneNumber = "1234567890"
    const message = encodeURIComponent(`Hi! I'm interested in ${product.name} ($${product.price})`)
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-0">
        <Link href={`/product/${product.id}`}>
          <div className="relative">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {product.badge && <Badge className="absolute top-3 left-3">{product.badge}</Badge>}
            {product.originalPrice && (
              <Badge variant="destructive" className="absolute top-3 right-3">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </Badge>
            )}
            <Button
              variant="secondary"
              size="icon"
              className={cn(
                "absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity",
                product.originalPrice && "right-16",
              )}
              onClick={(e) => {
                e.preventDefault()
                setIsWishlisted(!isWishlisted)
              }}
            >
              <Heart className={cn("h-4 w-4", isWishlisted && "fill-red-500 text-red-500")} />
            </Button>
          </div>
        </Link>
        <div className="p-4 space-y-3">
          <Link href={`/product/${product.id}`}>
            <h3 className="font-semibold line-clamp-1 hover:text-primary transition-colors">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
            )}
          </div>
          <Button className="w-full" size="sm" onClick={handleWhatsAppClick}>
            Buy on WhatsApp
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
