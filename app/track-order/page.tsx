"use client"

import { useState } from "react"
import { Search, Package, Truck, CheckCircle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [tracking, setTracking] = useState<any>(null)

  const handleTrack = () => {
    // Simulate tracking data - in real app, this would fetch from API
    setTracking({
      orderNumber: orderNumber,
      status: "In Transit",
      estimatedDelivery: "Tomorrow, Dec 25",
      timeline: [
        { status: "Order Placed", date: "Dec 22, 10:30 AM", completed: true },
        { status: "Order Confirmed", date: "Dec 22, 11:00 AM", completed: true },
        { status: "Packed", date: "Dec 23, 2:00 PM", completed: true },
        { status: "Out for Delivery", date: "Dec 24, 9:00 AM", completed: true },
        { status: "Delivered", date: "Pending", completed: false },
      ],
    })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Track Your Order</h1>
          <p className="text-muted-foreground text-lg">Enter your order number to see the latest status</p>
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="orderNumber">Order Number</Label>
                <div className="flex gap-2">
                  <Input
                    id="orderNumber"
                    placeholder="e.g., NM-2024-001234"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleTrack} disabled={!orderNumber}>
                    <Search className="h-4 w-4 mr-2" />
                    Track
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                You can find your order number in the WhatsApp confirmation message we sent you.
              </p>
            </div>
          </CardContent>
        </Card>

        {tracking && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Order Number</p>
                    <p className="font-semibold">{tracking.orderNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                    <p className="font-semibold text-primary">{tracking.estimatedDelivery}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-4 bg-primary/10 rounded-lg">
                  <Truck className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-primary">{tracking.status}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tracking Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {tracking.timeline.map((item: any, index: number) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${
                            item.completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {item.completed ? <CheckCircle className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                        </div>
                        {index < tracking.timeline.length - 1 && (
                          <div className={`w-0.5 h-12 ${item.completed ? "bg-primary" : "bg-muted"}`} />
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <p className="font-semibold">{item.status}</p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground mb-4">Need help with your order?</p>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a
                    href={`https://wa.me/250788123456?text=Hello%20MRE%20Mart,%20I%20need%20help%20with%20order%20${tracking.orderNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Contact Support on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {!tracking && (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Enter your order number above to track your package</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
