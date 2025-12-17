import { Link } from "wouter";
import { ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        productId: product.id,
        productName: product.name,
        price: parseFloat(product.price as string),
        quantity: 1,
        image: product.image || undefined,
      })
    );
  };

  return (
    <Link href={`/shop/product/${product.id}`}>
      <Card
        className="group overflow-visible cursor-pointer hover-elevate transition-all duration-200"
        data-testid={`card-product-${product.id}`}
      >
        <div className="relative aspect-square overflow-hidden rounded-t-md bg-muted">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-muted">
              <ShoppingCart className="h-12 w-12 text-muted-foreground/40" />
            </div>
          )}
          {product.stock === 0 && (
            <Badge
              variant="destructive"
              className="absolute top-2 left-2"
            >
              Нет в наличии
            </Badge>
          )}
          <Button
            size="icon"
            className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <CardContent className="p-4">
          <h3
            className="font-medium text-sm line-clamp-2 mb-2"
            data-testid={`text-product-name-${product.id}`}
          >
            {product.name}
          </h3>
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-bold text-lg"
              data-testid={`text-product-price-${product.id}`}
            >
              {parseFloat(product.price as string).toLocaleString("ru-RU")} ₽
            </span>
            {product.stock !== null && product.stock > 0 && product.stock < 10 && (
              <Badge variant="secondary" className="text-xs">
                Осталось {product.stock}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
