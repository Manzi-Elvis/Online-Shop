"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, MessageCircle, Copy, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [copied, setCopied] = useState(false)
  const phoneNumber = "+250788123456"

  const copyPhoneNumber = () => {
    navigator.clipboard.writeText(phoneNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-muted-foreground text-lg">
            We're here to help! Reach out to us through any of these channels
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <MessageCircle className="h-8 w-8 text-primary mb-2" />
              <CardTitle>WhatsApp</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Chat with us directly on WhatsApp for instant support</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 bg-muted px-3 py-2 rounded text-sm">{phoneNumber}</code>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={copyPhoneNumber}
                  className="flex-shrink-0 bg-transparent"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <Button className="w-full" asChild>
                <a
                  href={`https://wa.me/${phoneNumber.replace(/\+/g, "")}?text=Hello%20MRE%20Mart`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open WhatsApp
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Phone className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Phone</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Call us during business hours</p>
              <p className="font-semibold text-lg">{phoneNumber}</p>
              <p className="text-sm text-muted-foreground">
                Monday - Saturday: 8:00 AM - 8:00 PM
                <br />
                Sunday: 9:00 AM - 6:00 PM
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Mail className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Email</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Send us an email and we'll respond within 24 hours</p>
              <a href="mailto:info@mremart.rw" className="font-semibold text-lg text-primary hover:underline">
                info@mremart.rw
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <MapPin className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Visit Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Come visit our office in Kigali</p>
              <address className="not-italic">
                <p className="font-semibold">MRE Mart Rwanda</p>
                <p className="text-muted-foreground">
                  KN 5 Ave, Kigali
                  <br />
                  Rwanda
                </p>
              </address>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Before contacting us, you might find your answer in our FAQ section.
            </p>
            <Button variant="outline" asChild>
              <a href="/faq">View FAQ</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
