"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Heart, Share2, ShoppingCart, Truck, Shield, RotateCcw, MessageCircle } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ProductCard } from "@/components/product-card"

const productData: Record<string, any> = {
  "1": {
    id: 1,
    name: "Wireless Headphones Pro",
    price: 169000,
    originalPrice: 260000,
    rating: 4.8,
    reviews: 234,
    badge: "Trending",
    category: "Electronics",
    inStock: true,
    images: [
      "/wireless-headphones.png",
      "/headphones-side-view.png",
      "/headphones-case.png",
      "/headphones-controls.jpg",
    ],
    description:
      "Experience premium sound quality with our Wireless Headphones Pro. Featuring active noise cancellation, 30-hour battery life, and premium comfort for all-day wear.",
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life",
      "Premium memory foam ear cushions",
      "Bluetooth 5.2 connectivity",
      "Built-in microphone for calls",
      "Foldable design with carrying case",
    ],
    specifications: {
      Brand: "AudioTech",
      Model: "WH-Pro 2024",
      "Driver Size": "40mm",
      "Frequency Response": "20Hz - 20kHz",
      Impedance: "32 Ohm",
      Weight: "250g",
      "Battery Life": "30 hours",
      "Charging Time": "2 hours",
    },
  },
  "2": {
    id: 2,
    name: "Smart Watch Series 5",
    price: 390000,
    originalPrice: 520000,
    rating: 4.9,
    reviews: 567,
    badge: "Best Seller",
    category: "Electronics",
    inStock: true,
    images: [
      "/smartwatch-lifestyle.png",
      "/smartwatch-display.jpg",
      "/smartwatch-bands.jpg",
      "/smartwatch-charging.jpg",
    ],
    description:
      "Stay connected and track your fitness with the Smart Watch Series 5. Features include heart rate monitoring, GPS tracking, and seamless smartphone integration.",
    features: [
      "Heart rate & SpO2 monitoring",
      "Built-in GPS",
      "Water resistant (5ATM)",
      "7-day battery life",
      "AMOLED display",
      "100+ workout modes",
    ],
    specifications: {
      Brand: "TechFit",
      Model: "Series 5",
      "Display Size": "1.4 inches",
      Resolution: "454 x 454",
      "Battery Life": "7 days",
      "Water Resistance": "5ATM",
      Connectivity: "Bluetooth 5.0, WiFi",
      Sensors: "Heart Rate, SpO2, Accelerometer, Gyroscope",
    },
  },
}

const relatedProducts = [
  {
    id: 3,
    name: "Premium Backpack",
    price: 104000,
    originalPrice: 156000,
    image: "/colorful-backpack-on-wooden-table.png",
    rating: 4.7,
    reviews: 189,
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
  },
]

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string
  const product = productData[productId] || productData["1"]

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleWhatsAppPurchase = () => {
    const phoneNumber = "250788123456"
    const message = encodeURIComponent(
      `Hi! I want to buy ${product.name} (Quantity: ${quantity}) for ${(product.price * quantity).toLocaleString()} RWF`,
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out ${product.name} on MRE Mart!`,
        url: window.location.href,
      })
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/catalog" className="hover:text-foreground">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* Product Details */}
          <div className="grid gap-8 lg:grid-cols-2 mb-16">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
                <img
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {product.badge && <Badge className="absolute top-4 left-4">{product.badge}</Badge>}
                {product.originalPrice && (
                  <Badge variant="destructive" className="absolute top-4 right-4">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </Badge>
                )}
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      "relative aspect-square overflow-hidden rounded-lg border-2 transition-all",
                      selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground",
                    )}
                  >
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} view ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h1 className="text-3xl font-bold tracking-tight text-balance">{product.name}</h1>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className="bg-transparent"
                    >
                      <Heart className={cn("h-5 w-5", isWishlisted && "fill-red-500 text-red-500")} />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleShare} className="bg-transparent">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-4 w-4",
                            i < Math.floor(product.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "fill-muted text-muted",
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                  </div>
                  <Badge variant={product.inStock ? "default" : "secondary"}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold">{product.price.toLocaleString()} RWF</span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {product.originalPrice.toLocaleString()} RWF
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <p className="text-sm text-green-600 dark:text-green-400">
                    You save {(product.originalPrice - product.price).toLocaleString()} RWF (
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off)
                  </p>
                )}
              </div>

              <Separator />

              <div>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Quantity</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="bg-transparent"
                  >
                    -
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="bg-transparent"
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button size="lg" className="w-full gap-2" onClick={handleWhatsAppPurchase}>
                  <MessageCircle className="h-5 w-5" />
                  Buy on WhatsApp - {(product.price * quantity).toLocaleString()} RWF
                </Button>
                <Button size="lg" variant="outline" className="w-full gap-2 bg-transparent">
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </Button>
              </div>

              {/* Features */}
              <Card>
                <CardContent className="p-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Truck className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Free Delivery</p>
                        <p className="text-xs text-muted-foreground">On orders over 65,000 RWF</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Shield className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Warranty</p>
                        <p className="text-xs text-muted-foreground">1 year coverage</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <RotateCcw className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Easy Returns</p>
                        <p className="text-xs text-muted-foreground">30-day return policy</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mb-16">
            <Tabs defaultValue="features" className="w-full">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
              </TabsList>
              <TabsContent value="features" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Key Features</h3>
                    <ul className="space-y-3">
                      {product.features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="h-6 w-6 shrink-0 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                          </div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="specifications" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4">Technical Specifications</h3>
                    <div className="space-y-3">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between py-2 border-b last:border-0">
                          <span className="font-medium">{key}</span>
                          <span className="text-muted-foreground">{value as string}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Customer reviews coming soon!</p>
                      <Button variant="outline" className="mt-4 bg-transparent">
                        Write a Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Products */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold tracking-tight">You May Also Like</h2>
              <p className="text-muted-foreground">Similar products that might interest you</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
