"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Minus, ShoppingBag, MessageCircle } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

interface CartItem {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  quantity: number
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Wireless Headphones Pro",
      price: 169000,
      originalPrice: 260000,
      image: "/wireless-headphones.png",
      quantity: 1,
    },
    {
      id: 2,
      name: "Smart Watch Series 5",
      price: 390000,
      originalPrice: 520000,
      image: "/smartwatch-lifestyle.png",
      quantity: 1,
    },
    {
      id: 3,
      name: "Premium Backpack",
      price: 104000,
      originalPrice: 156000,
      image: "/colorful-backpack-on-wooden-table.png",
      quantity: 2,
    },
  ])

  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "save10") {
      setAppliedPromo("SAVE10")
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = appliedPromo ? subtotal * 0.1 : 0
  const shipping = subtotal > 130000 ? 0 : 13000
  const total = subtotal - discount + shipping

  const handleWhatsAppCheckout = () => {
    const phoneNumber = "250788123456"
    const itemsList = cartItems
      .map((item) => `${item.name} x${item.quantity} - ${(item.price * item.quantity).toLocaleString()} RWF`)
      .join("\n")
    const message = encodeURIComponent(
      `Hi! I want to checkout with the following items:\n\n${itemsList}\n\nSubtotal: ${subtotal.toLocaleString()} RWF\nShipping: ${shipping.toLocaleString()} RWF\nTotal: ${total.toLocaleString()} RWF`,
    )
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-6 p-8">
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Your cart is empty</h2>
              <p className="text-muted-foreground">Add some products to get started!</p>
            </div>
            <Link href="/catalog">
              <Button size="lg">Continue Shopping</Button>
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
            <h1 className="text-3xl font-bold tracking-tight mb-2">Shopping Cart</h1>
            <p className="text-muted-foreground">{cartItems.length} items in your cart</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link href={`/product/${item.id}`}>
                              <h3 className="font-semibold hover:text-primary transition-colors">{item.name}</h3>
                            </Link>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-lg font-bold">{item.price.toLocaleString()} RWF</span>
                              {item.originalPrice && (
                                <span className="text-sm text-muted-foreground line-through">
                                  {item.originalPrice.toLocaleString()} RWF
                                </span>
                              )}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-12 text-center font-medium">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <span className="font-semibold">{(item.price * item.quantity).toLocaleString()} RWF</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">{subtotal.toLocaleString()} RWF</span>
                    </div>
                    {appliedPromo && (
                      <div className="flex items-center justify-between text-green-600 dark:text-green-400">
                        <span>Discount ({appliedPromo})</span>
                        <span>-{discount.toLocaleString()} RWF</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="font-medium">
                        {shipping === 0 ? "FREE" : `${shipping.toLocaleString()} RWF`}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <p className="text-xs text-muted-foreground">
                        Add {(130000 - subtotal).toLocaleString()} RWF more for free shipping
                      </p>
                    )}
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{total.toLocaleString()} RWF</span>
                  </div>

                  {/* Promo Code */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Promo Code</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        disabled={!!appliedPromo}
                      />
                      <Button
                        variant="outline"
                        onClick={applyPromoCode}
                        disabled={!!appliedPromo}
                        className="bg-transparent"
                      >
                        Apply
                      </Button>
                    </div>
                    {appliedPromo && (
                      <Badge variant="secondary" className="w-fit">
                        {appliedPromo} applied
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Button size="lg" className="w-full gap-2" onClick={handleWhatsAppCheckout}>
                      <MessageCircle className="h-5 w-5" />
                      Checkout on WhatsApp
                    </Button>
                    <Link href="/catalog">
                      <Button variant="outline" size="lg" className="w-full bg-transparent">
                        Continue Shopping
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
