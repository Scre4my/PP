import { useRoute, Link } from "wouter";
import { ArrowLeft, Minus, Plus, ShoppingCart, Heart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { StorefrontHeader } from "@/components/storefront/header";
import { CartDrawer } from "@/components/storefront/cart-drawer";
import { ProductCard } from "@/components/storefront/product-card";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";
import { useState } from "react";

export default function ProductPage() {
  const [, params] = useRoute("/shop/product/:id");
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const categories = useAppSelector((state) => state.categories.items);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === params?.id);
  const category = categories.find((c) => c.id === product?.categoryId);
  const relatedProducts = products
    .filter((p) => p.id !== product?.id && p.categoryId === product?.categoryId)
    .slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <StorefrontHeader />
        <CartDrawer />
        <main className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Skeleton className="aspect-square rounded-lg" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-1/2" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        productId: product.id,
        productName: product.name,
        price: parseFloat(product.price as string),
        quantity,
        image: product.image || undefined,
      })
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <StorefrontHeader />
      <CartDrawer />

      <main className="container mx-auto px-4 py-8">
        <Link href="/shop">
          <Button variant="ghost" className="mb-6" data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Назад к каталогу
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <ShoppingCart className="h-24 w-24 text-muted-foreground/40" />
              </div>
            )}
            {product.stock === 0 && (
              <Badge variant="destructive" className="absolute top-4 left-4">
                Нет в наличии
              </Badge>
            )}
          </div>

          <div className="space-y-6">
            {category && (
              <Badge variant="secondary" data-testid="badge-category">
                {category.name}
              </Badge>
            )}

            <h1
              className="text-3xl font-bold"
              data-testid="text-product-name"
            >
              {product.name}
            </h1>

            <p
              className="text-4xl font-bold"
              data-testid="text-product-price"
            >
              {parseFloat(product.price as string).toLocaleString("ru-RU")} ₽
            </p>

            {product.description && (
              <p
                className="text-muted-foreground"
                data-testid="text-product-description"
              >
                {product.description}
              </p>
            )}

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Количество:</span>
                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={product.stock !== null && quantity >= product.stock}
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {product.stock !== null && product.stock > 0 && (
                  <span className="text-sm text-muted-foreground">
                    В наличии: {product.stock} шт.
                  </span>
                )}
              </div>

              <div className="flex gap-3 flex-wrap">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Добавить в корзину
                </Button>
                <Button size="lg" variant="outline" data-testid="button-wishlist">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" data-testid="button-share">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Похожие товары</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
