"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Quote } from "lucide-react"

interface QuoteType {
  text: string
  author: string
}

export default function QuoteApp() {
  const [quote, setQuote] = useState<QuoteType | null>(null)
  const [loading, setLoading] = useState(false)

  const fetchQuote = async () => {
    setLoading(true)
    try {
      console.log(" Fetching new quote...")
      const response = await fetch("/api/quotes")
      if (!response.ok) {
        throw new Error("Failed to fetch quote")
      }
      const data = await response.json()
      console.log(" Received quote:", data)
      setQuote(data)
    } catch (error) {
      console.error("Error fetching quote:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Quote className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Daily Inspiration</h1>
          </div>
          <p className="text-muted-foreground text-lg">Discover wisdom and motivation with every click</p>
        </div>

        {/* Quote Display */}
        <Card className="bg-card border-border p-8 min-h-[200px] flex items-center justify-center">
          {quote ? (
            <div className="text-center space-y-4">
              <blockquote className="text-2xl md:text-3xl font-bold text-card-foreground leading-relaxed text-pretty">
                "{quote.text}"
              </blockquote>
              <cite className="text-lg text-muted-foreground font-medium">— {quote.author}</cite>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <Quote className="h-16 w-16 text-muted-foreground mx-auto opacity-50" />
              <p className="text-xl text-muted-foreground">
                Click the button below to get your first inspirational quote!
              </p>
            </div>
          )}
        </Card>

        {/* Fetch Button */}
        <div className="text-center">
          <Button
            onClick={fetchQuote}
            disabled={loading}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-200 hover:scale-105"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Getting Quote...
              </div>
            ) : (
              "Get New Quote"
            )}
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center pt-8">
          <p className="text-sm text-muted-foreground">Find inspiration in every moment</p>
        </div>
      </div>
    </div>
  )
}
