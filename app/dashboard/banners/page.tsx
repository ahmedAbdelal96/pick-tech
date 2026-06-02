"use client"

import { useState } from "react"
import { Plus, MoreHorizontal, Pencil, Trash2, Power, PowerOff } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const banners = [
  {
    id: "1",
    title: "Limited Time Offer",
    subtitle: "Get 20% off on all new projects started this month!",
    imageUrl: "/promo-banner-blue.jpg",
    ctaText: "Get Started",
    ctaLink: "/contact",
    active: true,
    order: 0,
  },
  {
    id: "2",
    title: "New Mobile App Service",
    subtitle: "Now offering cross-platform mobile development with Flutter",
    imageUrl: "/promo-banner-green.jpg",
    ctaText: "Learn More",
    ctaLink: "/services#mobile",
    active: false,
    order: 1,
  },
  {
    id: "3",
    title: "Free Consultation",
    subtitle: "Book a free 30-minute consultation with our experts",
    imageUrl: "/promo-banner-orange.jpg",
    ctaText: "Book Now",
    ctaLink: "/contact",
    active: false,
    order: 2,
  },
]

export default function BannersPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const activeBanner = banners.find((b) => b.active)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Banners</h1>
          <p className="text-muted-foreground">Manage promotional banners displayed on the website</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Banner
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Banner</DialogTitle>
              <DialogDescription>Add a new promotional banner to your website.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="e.g., Limited Time Offer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input id="subtitle" placeholder="e.g., Get 20% off..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ctaText">Button Text</Label>
                <Input id="ctaText" placeholder="e.g., Get Started" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ctaLink">Button Link</Label>
                <Input id="ctaLink" placeholder="e.g., /contact" />
              </div>
              <div className="space-y-2">
                <Label>Banner Image</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>Create Banner</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Banner Preview */}
      {activeBanner && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Currently Active</CardTitle>
            <CardDescription>This banner is displayed on your website</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-[3/1] rounded-lg overflow-hidden bg-muted">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70 flex items-center p-8">
                <div className="text-primary-foreground">
                  <div className="text-2xl font-bold mb-2">{activeBanner.title}</div>
                  <div className="text-primary-foreground/80 mb-4">{activeBanner.subtitle}</div>
                  <Button variant="secondary" size="sm">
                    {activeBanner.ctaText}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* All Banners */}
      <Card>
        <CardHeader>
          <CardTitle>All Banners</CardTitle>
          <CardDescription>Only one banner can be active at a time</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {banners.map((banner) => (
              <div
                key={banner.id}
                className={`flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg border ${
                  banner.active ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <div className="relative h-20 w-32 rounded overflow-hidden bg-muted shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/70" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{banner.title}</span>
                    {banner.active && <Badge>Active</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{banner.subtitle}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    CTA: {banner.ctaText} → {banner.ctaLink}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{banner.active ? "Active" : "Inactive"}</span>
                    <Switch checked={banner.active} />
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        {banner.active ? (
                          <>
                            <PowerOff className="mr-2 h-4 w-4" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <Power className="mr-2 h-4 w-4" />
                            Activate
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
