"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { useEffect, useState, Suspense } from "react"

const categories = ["All", "Web", "Mobile", "Desktop"]

function FilterContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [search, setSearch] = useState(searchParams.get("search") || "")
  const [category, setCategory] = useState(searchParams.get("filter") || "All")

  // Debounce search update
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString())
      if (search) {
        params.set("search", search)
      } else {
        params.delete("search")
      }
      
      // Only push if changed
      if (params.toString() !== searchParams.toString()) {
        router.push(`?${params.toString()}`)
      }
    }, 500)
    return () => clearTimeout(timer)
  }, [search, router, searchParams])

  const handleCategoryChange = (cat: string) => {
    setCategory(cat)
    const params = new URLSearchParams(searchParams.toString())
    if (cat && cat !== "All") {
      params.set("filter", cat)
    } else {
      params.delete("filter")
    }
    router.push(`?${params.toString()}`)
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
      <div className="relative w-full sm:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search projects..." 
          className="pl-10" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="flex gap-2 flex-wrap justify-center">
        {categories.map((cat) => (
          <Button 
            key={cat} 
            variant={category === cat || (cat === "All" && !searchParams.get("filter")) ? "default" : "outline"} 
            size="sm"
            onClick={() => handleCategoryChange(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>
    </div>
  )
}

export function ProjectFilters() {
  return (
    <Suspense fallback={<div>Loading filters...</div>}>
      <FilterContent />
    </Suspense>
  )
}
