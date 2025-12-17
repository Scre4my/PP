import { Link } from "wouter";
import { Package, User, MapPin, Clock, ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StorefrontHeader } from "@/components/storefront/header";
import { CartDrawer } from "@/components/storefront/cart-drawer";
import { useAppSelector } from "@/store/hooks";

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  new: { label: "Новый", variant: "default" },
  processing: { label: "В обработке", variant: "secondary" },
  shipped: { label: "Отправлен", variant: "outline" },
  completed: { label: "Доставлен", variant: "default" },
  cancelled: { label: "Отменён", variant: "destructive" },
};

export default function AccountPage() {
  const orders = useAppSelector((state) => state.orders.items);

  return (
    <div className="min-h-screen bg-background">
      <StorefrontHeader />
      <CartDrawer />

      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8" data-testid="text-page-title">
          Личный кабинет
        </h1>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders" className="gap-2" data-testid="tab-orders">
              <Package className="h-4 w-4" />
              Заказы
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2" data-testid="tab-profile">
              <User className="h-4 w-4" />
              Профиль
            </TabsTrigger>
            <TabsTrigger value="addresses" className="gap-2" data-testid="tab-addresses">
              <MapPin className="h-4 w-4" />
              Адреса
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-4">
            {orders.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <div className="rounded-full bg-muted p-6 mb-4">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">Заказов пока нет</h2>
                  <p className="text-muted-foreground mb-6 text-center">
                    Оформите первый заказ и он появится здесь
                  </p>
                  <Link href="/shop">
                    <Button data-testid="button-start-shopping">
                      Начать покупки
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              orders.map((order) => {
                const status = statusLabels[order.status] || statusLabels.new;
                return (
                  <Card key={order.id} data-testid={`card-order-${order.id}`}>
                    <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
                      <div className="space-y-1">
                        <CardTitle className="text-base">
                          Заказ #{order.id.slice(-8)}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleDateString("ru-RU", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })
                            : "—"}
                        </div>
                      </div>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {order.items.slice(0, 3).map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-3 text-sm"
                          >
                            <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center shrink-0">
                              <Package className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{item.productName}</p>
                              <p className="text-muted-foreground">
                                {item.quantity} шт.
                              </p>
                            </div>
                            <p className="font-medium">
                              {(parseFloat(item.price as string) * item.quantity).toLocaleString(
                                "ru-RU"
                              )}{" "}
                              ₽
                            </p>
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <p className="text-sm text-muted-foreground">
                            и ещё {order.items.length - 3} товар(ов)
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <span className="font-medium">
                          Итого: {parseFloat(order.total as string).toLocaleString("ru-RU")} ₽
                        </span>
                        <Button variant="ghost" size="sm" data-testid={`button-view-order-${order.id}`}>
                          Подробнее
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </TabsContent>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Личные данные</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
                    П
                  </div>
                  <div>
                    <p className="font-medium text-lg">Покупатель</p>
                    <p className="text-muted-foreground">customer@example.com</p>
                  </div>
                </div>
                <Button variant="outline" data-testid="button-edit-profile">
                  Редактировать профиль
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="addresses">
            <Card>
              <CardHeader>
                <CardTitle>Адреса доставки</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Сохранённых адресов пока нет
                  </p>
                  <Button variant="outline" data-testid="button-add-address">
                    Добавить адрес
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
