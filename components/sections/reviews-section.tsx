"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const reviews = [
  {
    id: 1,
    name: "John Smith",
    company: "ShopCo",
    role: "CEO",
    rating: 5,
    text: "Excellent work! The team delivered our e-commerce platform on time and exceeded expectations. The attention to detail and technical expertise was outstanding. Highly recommend Pick Tech for any software project.",
    avatar: "/professional-man-portrait.png",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    company: "HealthTech Inc",
    role: "CTO",
    rating: 5,
    text: "Professional, responsive, and highly skilled. They understood our healthcare requirements perfectly and delivered a solution that has transformed how we serve our patients.",
    avatar: "/professional-woman-portrait.png",
  },
  {
    id: 3,
    name: "Michael Chen",
    company: "SalesPro",
    role: "Product Manager",
    rating: 5,
    text: "Great experience working with Pick Tech. The project was delivered on schedule and the communication throughout was excellent. The CRM system has significantly improved our sales processes.",
    avatar: "/asian-man-professional-portrait.png",
  },
]

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  const currentReview = reviews[currentIndex]

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground">
            Don&apos;t just take our word for it - hear from our satisfied clients
          </p>
        </div>

        {/* Review Card */}
        <div className="max-w-3xl mx-auto">
          <Card className="relative">
            <CardContent className="p-8 md:p-12">
              <Quote className="h-12 w-12 text-primary/20 mb-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < currentReview.rating ? "text-yellow-500 fill-yellow-500" : "text-muted"}`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-lg md:text-xl leading-relaxed mb-8 text-pretty">&ldquo;{currentReview.text}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={currentReview.avatar || "/placeholder.svg"} alt={currentReview.name} />
                  <AvatarFallback>{currentReview.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold">{currentReview.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {currentReview.role} at {currentReview.company}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevReview} aria-label="Previous review">
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={nextReview} aria-label="Next review">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
