"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { SlidersHorizontal } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

// Mock product data
const allProducts = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    price: 169000,
    originalPrice: 260000,
    image: "/wireless-headphones.png",
    rating: 4.8,
    reviews: 234,
    category: "electronics",
    badge: "Trending",
  },
  {
    id: 2,
    name: "Smart Watch Series 5",
    price: 390000,
    originalPrice: 520000,
    image: "/smartwatch-lifestyle.png",
    rating: 4.9,
    reviews: 567,
    category: "electronics",
    badge: "Best Seller",
  },
  {
    id: 3,
    name: "Premium Backpack",
    price: 104000,
    originalPrice: 156000,
    image: "/colorful-backpack-on-wooden-table.png",
    rating: 4.7,
    reviews: 189,
    category: "fashion",
    badge: "New",
  },
  {
    id: 4,
    name: "Portable Speaker",
    price: 117000,
    originalPrice: 169000,
    image: "/bluetooth-speaker.jpg",
    rating: 4.6,
    reviews: 345,
    category: "electronics",
    badge: "Hot Deal",
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 156000,
    originalPrice: 208000,
    image: "/running-shoes.jpg",
    rating: 4.7,
    reviews: 423,
    category: "sports",
    badge: "Popular",
  },
  {
    id: 6,
    name: "Yoga Mat Premium",
    price: 65000,
    originalPrice: 104000,
    image: "/rolled-yoga-mat.png",
    rating: 4.5,
    reviews: 156,
    category: "sports",
  },
  {
    id: 7,
    name: "Leather Wallet",
    price: 78000,
    originalPrice: 117000,
    image: "/leather-wallet.jpg",
    rating: 4.8,
    reviews: 289,
    category: "fashion",
    badge: "Premium",
  },
  {
    id: 8,
    name: "Sunglasses Classic",
    price: 117000,
    image: "/stylish-sunglasses.png",
    rating: 4.6,
    reviews: 178,
    category: "fashion",
  },
  {
    id: 9,
    name: "Coffee Maker Deluxe",
    price: 195000,
    originalPrice: 260000,
    image: "/modern-coffee-maker.png",
    rating: 4.9,
    reviews: 512,
    category: "home & kitchen",
    badge: "Top Rated",
  },
  {
    id: 10,
    name: "Desk Lamp LED",
    price: 52000,
    originalPrice: 78000,
    image: "/modern-desk-lamp.png",
    rating: 4.4,
    reviews: 234,
    category: "home & kitchen",
  },
  {
    id: 11,
    name: "Skincare Set",
    price: 104000,
    originalPrice: 156000,
    image: "/skincare-products-display.png",
    rating: 4.7,
    reviews: 389,
    category: "beauty",
    badge: "Bundle",
  },
  {
    id: 12,
    name: "Hair Dryer Pro",
    price: 130000,
    originalPrice: 195000,
    image: "/hair-dryer.png",
    rating: 4.6,
    reviews: 267,
    category: "beauty",
  },
]

export default function CatalogPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000])
  const [sortBy, setSortBy] = useState("featured")

  // Filter products
  let filteredProducts = allProducts.filter((product) => {
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false
    }
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false
    }
    return true
  })

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.id - a.id
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2">All Products</h1>
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} of {allProducts.length} products
            </p>
          </div>

          <div className="flex gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24">
                <ProductFilters
                  selectedCategories={selectedCategories}
                  onCategoriesChange={setSelectedCategories}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                />
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 gap-4">
                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden gap-2 bg-transparent">
                      <SlidersHorizontal className="h-4 w-4" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <ProductFilters
                        selectedCategories={selectedCategories}
                        onCategoriesChange={setSelectedCategories}
                        priceRange={priceRange}
                        onPriceRangeChange={setPriceRange}
                      />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2 ml-auto">
                  <span className="text-sm text-muted-foreground hidden sm:inline">Sort by:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No products found matching your filters.</p>
                  <Button
                    variant="outline"
                    className="mt-4 bg-transparent"
                    onClick={() => {
                      setSelectedCategories([])
                      setPriceRange([0, 500000])
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
