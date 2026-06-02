import Link from "next/link"
import { Star, Quote, ArrowRight, MessageSquarePlus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import connectDB from "@/lib/db"
import Review from "@/lib/models/Review"

export const revalidate = 0

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  )
}

export default async function ReviewsPage() {
  await connectDB()
  const reviews = await Review.find({ approved: true }).sort({ createdAt: -1 })

  const stats = {
    averageRating: reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "0.0",
    totalReviews: reviews.length,
    fiveStarReviews: reviews.filter((r) => r.rating === 5).length,
  }
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                Client Testimonials
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">What Our Clients Say</h1>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with Pick
                Tech on their digital projects.
              </p>
              <Button asChild size="lg">
                <Link href="/reviews/submit">
                  <MessageSquarePlus className="mr-2 h-5 w-5" />
                  Share Your Experience
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 border-y bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-4xl font-bold">{stats.averageRating}</span>
                  <Star className="h-8 w-8 fill-yellow-400 text-yellow-400" />
                </div>
                <p className="text-muted-foreground">Average Rating</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">{stats.totalReviews}+</div>
                <p className="text-muted-foreground">Happy Clients</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">{stats.fiveStarReviews}</div>
                <p className="text-muted-foreground">5-Star Reviews</p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <Card key={review.id} className="h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <Quote className="h-8 w-8 text-primary/20 mb-4" />
                    <p className="text-muted-foreground flex-1 mb-6 leading-relaxed">&quot;{review.comment}&quot;</p>
                    <div className="flex items-start gap-4 pt-4 border-t">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={review.image || "/placeholder.svg"} alt={review.name} />
                        <AvatarFallback>
                          {review.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold">{review.name}</div>
                        <div className="text-sm text-muted-foreground truncate">
                          {review.position} at {review.company}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <StarRating rating={review.rating} />
                        </div>
                      </div>
                    </div>
                    {review.project && (
                      <Badge variant="outline" className="mt-4 w-fit">
                        {review.project}
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-balance">Ready to Join Our Happy Clients?</h2>
              <p className="text-primary-foreground/80 mb-8 text-pretty">
                Let&apos;s discuss your project and see how we can help transform your ideas into reality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/contact">
                    Start Your Project
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground/30 hover:bg-primary-foreground/10"
                  asChild
                >
                  <Link href="/projects">View Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
