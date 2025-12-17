import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Search, Menu, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setSearchQuery } from "@/store/slices/productsSlice";
import { setCartOpen } from "@/store/slices/cartSlice";
import { useState } from "react";

export function StorefrontHeader() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const searchQuery = useAppSelector((state) => state.products.searchQuery);
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocation("/shop");
  };

  const navLinks = [
    { href: "/shop", label: "Каталог" },
    { href: "/shop/categories", label: "Категории" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="md:hidden"
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="text-lg font-medium hover-elevate px-3 py-2 rounded-md block">
                        {link.label}
                      </span>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Link href="/shop">
              <span
                className="flex items-center gap-2 font-semibold text-xl cursor-pointer"
                data-testid="link-logo"
              >
                <Store className="h-6 w-6 text-primary" />
                <span className="hidden sm:inline">MarketHub</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button variant="ghost" size="sm" data-testid={`link-${link.label.toLowerCase()}`}>
                    {link.label}
                  </Button>
                </Link>
              ))}
            </nav>
          </div>

          <form
            onSubmit={handleSearch}
            className="hidden sm:flex flex-1 max-w-md mx-4"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Поиск товаров..."
                className="pl-10 w-full"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                data-testid="input-search"
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Link href="/account">
              <Button
                size="icon"
                variant="ghost"
                data-testid="button-account"
              >
                <User className="h-5 w-5" />
              </Button>
            </Link>

            <Button
              size="icon"
              variant="ghost"
              className="relative"
              onClick={() => dispatch(setCartOpen(true))}
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge
                  variant="default"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
