"use client"

import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

interface ProductFiltersProps {
  selectedCategories: string[]
  onCategoriesChange: (categories: string[]) => void
  priceRange: [number, number]
  onPriceRangeChange: (range: [number, number]) => void
}

const categories = [
  { id: "electronics", label: "Electronics", count: 245 },
  { id: "fashion", label: "Fashion", count: 532 },
  { id: "home & living", label: "Home & Living", count: 189 },
  { id: "beauty", label: "Beauty", count: 321 },
  { id: "sports", label: "Sports", count: 156 },
  { id: "books", label: "Books", count: 423 },
]

export function ProductFilters({
  selectedCategories,
  onCategoriesChange,
  priceRange,
  onPriceRangeChange,
}: ProductFiltersProps) {
  const handleCategoryToggle = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      onCategoriesChange(selectedCategories.filter((id) => id !== categoryId))
    } else {
      onCategoriesChange([...selectedCategories, categoryId])
    }
  }

  const handleClearAll = () => {
    onCategoriesChange([])
    onPriceRangeChange([0, 500])
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" onClick={handleClearAll}>
          Clear All
        </Button>
      </div>

      <Separator />

      {/* Categories */}
      <div className="space-y-4">
        <h4 className="font-medium">Categories</h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => handleCategoryToggle(category.id)}
              />
              <Label
                htmlFor={category.id}
                className="text-sm font-normal cursor-pointer flex-1 flex items-center justify-between"
              >
                <span>{category.label}</span>
                <span className="text-muted-foreground">({category.count})</span>
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-4">
        <h4 className="font-medium">Price Range</h4>
        <div className="space-y-4">
          <Slider
            min={0}
            max={500}
            step={10}
            value={priceRange}
            onValueChange={(value) => onPriceRangeChange(value as [number, number])}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">${priceRange[0]}</span>
            <span className="text-muted-foreground">${priceRange[1]}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
