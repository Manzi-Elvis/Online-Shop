import { Package, Clock, CheckCircle, XCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Returns & Refunds Policy</h1>
          <p className="text-muted-foreground text-lg">We want you to be completely satisfied with your purchase</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <Clock className="h-8 w-8 text-primary mb-2" />
              <CardTitle>7-Day Return Window</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                You have 7 days from the date of delivery to return any item for a full refund or exchange.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Package className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Original Condition</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Items must be unused, in original packaging, and with all tags and accessories included.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Eligible for Return</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Products with manufacturing defects or damage</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Wrong items delivered</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Items not matching the description</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Unused items in original packaging within 7 days</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Not Eligible for Return</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span>Personal care items (cosmetics, perfumes, etc.)</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span>Perishable goods (food, groceries)</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span>Items without original packaging or tags</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                <span>Items damaged due to misuse</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>How to Return an Item</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4 list-decimal list-inside">
              <li className="text-muted-foreground">
                <span className="font-semibold text-foreground">Contact Us:</span> Message us on WhatsApp at +250 788
                123 456 with your order number and reason for return
              </li>
              <li className="text-muted-foreground">
                <span className="font-semibold text-foreground">Get Approval:</span> Our team will review your request
                and provide return instructions
              </li>
              <li className="text-muted-foreground">
                <span className="font-semibold text-foreground">Pack the Item:</span> Securely pack the item in its
                original packaging
              </li>
              <li className="text-muted-foreground">
                <span className="font-semibold text-foreground">Arrange Pickup:</span> We'll arrange a free pickup from
                your location in Kigali
              </li>
              <li className="text-muted-foreground">
                <span className="font-semibold text-foreground">Get Refund:</span> Once we receive and inspect the item,
                your refund will be processed within 3-5 business days
              </li>
            </ol>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Refund Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Refunds will be issued using the same payment method you used for the purchase:
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Mobile Money refunds: 1-2 business days</li>
              <li>• Bank transfer refunds: 3-5 business days</li>
              <li>• Cash on delivery: Refund via Mobile Money</li>
            </ul>
          </CardContent>
        </Card>

        <div className="text-center">
          <p className="text-muted-foreground mb-4">Need help with a return?</p>
          <Button size="lg" asChild>
            <a
              href="https://wa.me/250788123456?text=Hello%20MRE%20Mart,%20I%20would%20like%20to%20return%20an%20item"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start Return Process on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
