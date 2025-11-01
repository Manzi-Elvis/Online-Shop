"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Browse our catalog, select the products you want, and click 'Buy via WhatsApp'. You'll be redirected to WhatsApp where you can complete your order with our team.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Mobile Money (MTN Mobile Money, Airtel Money), bank transfers, and cash on delivery for orders within Kigali.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery within Kigali typically takes 1-2 business days. For other areas in Rwanda, delivery takes 2-4 business days depending on location.",
  },
  {
    question: "Do you offer free delivery?",
    answer:
      "Yes! We offer free delivery for orders above 130,000 RWF within Kigali. Standard delivery fees apply for orders below this amount and for deliveries outside Kigali.",
  },
  {
    question: "Can I return a product?",
    answer:
      "Yes, we accept returns within 7 days of delivery if the product is unused and in its original packaging. Contact us via WhatsApp to initiate a return.",
  },
  {
    question: "How do I track my order?",
    answer:
      "After placing your order via WhatsApp, our team will provide you with tracking updates. You can also visit our Track Order page and enter your order number.",
  },
  {
    question: "Are the products genuine?",
    answer:
      "Yes, all products sold on MRE Mart are 100% genuine and sourced from authorized distributors. We guarantee authenticity for all items.",
  },
  {
    question: "What if I receive a damaged product?",
    answer:
      "If you receive a damaged product, please contact us immediately via WhatsApp with photos of the damage. We'll arrange a replacement or full refund.",
  },
  {
    question: "Can I change or cancel my order?",
    answer:
      "Yes, you can change or cancel your order by contacting us on WhatsApp before the item is shipped. Once shipped, cancellation is not possible but you can return the item after delivery.",
  },
  {
    question: "Do you ship outside Rwanda?",
    answer:
      "Currently, we only deliver within Rwanda. We're working on expanding our delivery services to neighboring countries soon.",
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-muted-foreground text-lg">Find answers to common questions about shopping at MRE Mart</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index}>
              <CardContent className="p-0">
                <Button
                  variant="ghost"
                  className="w-full justify-between p-6 h-auto text-left font-semibold hover:bg-muted/50"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="text-base">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform flex-shrink-0 ml-4 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </Button>
                {openIndex === index && (
                  <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.answer}</div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <Button asChild>
            <a
              href="https://wa.me/250788123456?text=Hello%20MRE%20Mart,%20I%20have%20a%20question"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Us on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
