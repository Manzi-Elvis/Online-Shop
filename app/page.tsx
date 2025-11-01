"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Star, TrendingUp, Zap, Shield, Truck, MessageCircle } from "lucide-react"

export default function HomePage() {
  const categories = [
    { name: "Electronics", image: "/electronics-components.png", count: 245 },
    { name: "Fashion", image: "/diverse-fashion-collection.png", count: 532 },
    { name: "Home & Kitchen", image: "/cozy-living-room.png", count: 189 },
    { name: "Beauty", image: "/beauty-products-collection.png", count: 321 },
    { name: "Groceries", image: "/colorful-grocery-aisle.png", count: 456 },
    { name: "Sports", image: "/assorted-sports-gear.png", count: 156 },
  ]

  const featuredProducts = [
    {
      id: 1,
      name: "Wireless Headphones Pro",
      price: 169000,
      originalPrice: 260000,
      image: "/wireless-headphones.png",
      rating: 4.8,
      reviews: 234,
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
  ]

  const features = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Get your orders delivered quickly across Rwanda",
    },
    {
      icon: Shield,
      title: "Secure Payment",
      description: "Your transactions are protected",
    },
    {
      icon: Zap,
      title: "WhatsApp Checkout",
      description: "Buy directly through WhatsApp",
    },
    {
      icon: TrendingUp,
      title: "Best Prices",
      description: "Competitive prices guaranteed",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div className="space-y-6 animate-slide-in-up">
                <Badge className="w-fit">New Arrivals</Badge>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-balance">
                  Shop Smart,
                  <span className="text-primary"> Shop Easy</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl text-pretty">
                  Discover amazing products and buy directly through WhatsApp. Rwanda's trusted online shopping
                  destination for all your needs.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/catalog">
                    <Button size="lg" className="gap-2">
                      Shop Now
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/deals">
                    <Button size="lg" variant="outline">
                      View Deals
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative h-[400px] lg:h-[500px] animate-fade-in">
                <img
                  src="/shopping-hero-image.jpg"
                  alt="Shopping"
                  className="rounded-2xl object-cover w-full h-full shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 border-y bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">Shop by Category</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
                Explore our wide range of products across different categories
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <Link key={index} href={`/catalog?category=${category.name.toLowerCase()}`}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-0">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={category.image || "/placeholder.svg"}
                          alt={category.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                          <h3 className="text-xl font-bold">{category.name}</h3>
                          <p className="text-sm text-white/90">{category.count} products</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="mb-12 flex items-center justify-between">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Products</h2>
                <p className="text-muted-foreground text-lg">Handpicked items just for you</p>
              </div>
              <Link href="/catalog">
                <Button variant="outline" className="gap-2 bg-transparent">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <Badge className="absolute top-3 left-3">{product.badge}</Badge>
                        {product.originalPrice && (
                          <Badge variant="destructive" className="absolute top-3 right-3">
                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                          </Badge>
                        )}
                      </div>
                      <div className="p-4 space-y-3">
                        <h3 className="font-semibold line-clamp-1">{product.name}</h3>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">{product.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">({product.reviews})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold">{product.price.toLocaleString()} RWF</span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {product.originalPrice.toLocaleString()} RWF
                            </span>
                          )}
                        </div>
                        <Button className="w-full" size="sm">
                          Buy on WhatsApp
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Card className="overflow-hidden bg-gradient-to-br from-primary to-primary/80">
              <CardContent className="p-8 md:p-12 text-center text-primary-foreground">
                <div className="mx-auto max-w-2xl space-y-6">
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
                    Ready to Start Shopping?
                  </h2>
                  <p className="text-lg text-primary-foreground/90 text-pretty">
                    Join thousands of happy customers shopping through WhatsApp. Fast, easy, and secure delivery across
                    Rwanda.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Link href="/catalog">
                      <Button size="lg" variant="secondary" className="gap-2">
                        Browse Products
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      size="lg"
                      variant="outline"
                      className="gap-2 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary"
                      onClick={() => {
                        const phoneNumber = "250788123456"
                        const message = encodeURIComponent("Hi! I want to start shopping on MRE Mart.")
                        window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
                      }}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
