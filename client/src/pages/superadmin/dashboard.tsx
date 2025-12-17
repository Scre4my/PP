import { Store, DollarSign, ShoppingCart, TrendingUp, Users, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { Link } from "wouter";

export default function SuperAdminDashboard() {
  const stores = useAppSelector((state) => state.stores.items);

  const totalRevenue = stores.reduce(
    (sum, store) => sum + parseFloat(store.revenue as string || "0"),
    0
  );
  const totalOrders = stores.reduce(
    (sum, store) => sum + (store.ordersCount || 0),
    0
  );
  const totalProducts = stores.reduce(
    (sum, store) => sum + (store.productsCount || 0),
    0
  );
  const activeStores = stores.filter((s) => s.status === "active").length;
  const blockedStores = stores.filter((s) => s.status === "blocked").length;

  const metrics = [
    {
      title: "Всего магазинов",
      value: stores.length,
      icon: Store,
      description: `${activeStores} активных, ${blockedStores} заблокированных`,
    },
    {
      title: "Общая выручка",
      value: `${totalRevenue.toLocaleString("ru-RU")} ₽`,
      icon: DollarSign,
      description: "За все время",
    },
    {
      title: "Всего заказов",
      value: totalOrders,
      icon: ShoppingCart,
      description: "На платформе",
    },
    {
      title: "Всего товаров",
      value: totalProducts,
      icon: TrendingUp,
      description: "Во всех магазинах",
    },
  ];

  const recentStores = stores.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold" data-testid="text-page-title">
          Панель управления платформой
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title} data-testid={`card-metric-${metric.title.toLowerCase().replace(/\s/g, "-")}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {metric.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle>Последние магазины</CardTitle>
            <Link href="/superadmin/stores">
              <Button variant="ghost" size="sm" data-testid="button-view-all-stores">
                Все магазины
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentStores.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Store className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Магазинов пока нет</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentStores.map((store) => (
                  <div
                    key={store.id}
                    className="flex items-center justify-between gap-4"
                    data-testid={`store-row-${store.id}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shrink-0">
                        {store.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium truncate">{store.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {store.productsCount || 0} товаров
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={store.status === "active" ? "default" : "destructive"}
                      >
                        {store.status === "active" ? "Активен" : "Заблокирован"}
                      </Badge>
                      <span className="font-medium whitespace-nowrap">
                        {parseFloat(store.revenue as string || "0").toLocaleString("ru-RU")} ₽
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Статистика платформы</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Активные магазины</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{
                        width: `${stores.length > 0 ? (activeStores / stores.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className="font-medium">{activeStores}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Заблокированные</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-destructive rounded-full"
                      style={{
                        width: `${stores.length > 0 ? (blockedStores / stores.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className="font-medium">{blockedStores}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Средний чек</span>
                <span className="font-medium">
                  {totalOrders > 0
                    ? `${Math.round(totalRevenue / totalOrders).toLocaleString("ru-RU")} ₽`
                    : "—"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Товаров на магазин</span>
                <span className="font-medium">
                  {stores.length > 0
                    ? Math.round(totalProducts / stores.length)
                    : "—"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
