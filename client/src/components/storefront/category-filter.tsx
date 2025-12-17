import { ChevronDown, ChevronRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSelectedCategory, setPriceRange } from "@/store/slices/productsSlice";
import { useState } from "react";

export function CategoryFilter() {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.categories.items);
  const selectedCategory = useAppSelector((state) => state.products.selectedCategory);
  const priceRange = useAppSelector((state) => state.products.priceRange);
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(true);

  return (
    <aside className="space-y-6" data-testid="category-filter">
      <div className="flex items-center gap-2 text-lg font-semibold">
        <Filter className="h-5 w-5" />
        Фильтры
      </div>

      <Collapsible open={categoriesOpen} onOpenChange={setCategoriesOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className="w-full justify-between p-0 h-auto font-medium"
            data-testid="button-toggle-categories"
          >
            Категории
            {categoriesOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-3 space-y-1">
          <Button
            variant={selectedCategory === null ? "secondary" : "ghost"}
            size="sm"
            className="w-full justify-start"
            onClick={() => dispatch(setSelectedCategory(null))}
            data-testid="button-category-all"
          >
            Все категории
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "secondary" : "ghost"}
              size="sm"
              className="w-full justify-start"
              onClick={() => dispatch(setSelectedCategory(category.id))}
              data-testid={`button-category-${category.id}`}
            >
              {category.name}
            </Button>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Collapsible open={priceOpen} onOpenChange={setPriceOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className="w-full justify-between p-0 h-auto font-medium"
            data-testid="button-toggle-price"
          >
            Цена
            {priceOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-4 space-y-4">
          <Slider
            min={0}
            max={100000}
            step={1000}
            value={[priceRange.min, priceRange.max]}
            onValueChange={([min, max]) => dispatch(setPriceRange({ min, max }))}
            data-testid="slider-price-range"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{priceRange.min.toLocaleString("ru-RU")} ₽</span>
            <span>{priceRange.max.toLocaleString("ru-RU")} ₽</span>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </aside>
  );
}
