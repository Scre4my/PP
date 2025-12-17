import { Link } from "wouter";
import { Store, Shield, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

export default function HomePage() {
  const sections = [
    {
      title: "Интернет-магазин",
      description: "Просмотр каталога товаров, добавление в корзину и оформление заказов",
      icon: ShoppingBag,
      href: "/shop",
      color: "bg-blue-500",
    },
    {
      title: "Админ-панель магазина",
      description: "Управление товарами, категориями и обработка заказов",
      icon: Store,
      href: "/admin",
      color: "bg-green-500",
    },
    {
      title: "Суперадмин платформы",
      description: "Управление всеми магазинами, статистика и модерация",
      icon: Shield,
      href: "/superadmin",
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Store className="h-6 w-6 text-primary" />
            MarketHub
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">
            MarketHub Platform
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Платформа для управления интернет-магазинами. Выберите раздел для продолжения.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {sections.map((section) => (
            <Card
              key={section.href}
              className="hover-elevate transition-all duration-200"
              data-testid={`card-section-${section.href.slice(1)}`}
            >
              <CardHeader>
                <div
                  className={`h-12 w-12 rounded-lg ${section.color} flex items-center justify-center mb-4`}
                >
                  <section.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle>{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={section.href}>
                  <Button className="w-full" data-testid={`button-go-${section.href.slice(1)}`}>
                    Перейти
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>MarketHub Platform 2024. Демонстрационный проект.</p>
        </div>
      </footer>
    </div>
  );
}
