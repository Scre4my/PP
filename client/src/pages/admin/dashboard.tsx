import { Package, ShoppingCart, DollarSign, TrendingUp, Clock, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { Link } from "wouter";

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  new: { label: "Новый", variant: "default" },
  processing: { label: "В обработке", variant: "secondary" },
  shipped: { label: "Отправлен", variant: "outline" },
  completed: { label: "Доставлен", variant: "default" },
  cancelled: { label: "Отменён", variant: "destructive" },
};

export default function AdminDashboard() {
  const products = useAppSelector((state) => state.products.items);
  const orders = useAppSelector((state) => state.orders.items);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + parseFloat(order.total as string),
    0
  );
  const totalOrders = orders.length;
  const totalProducts = products.length;
  const newOrdersCount = orders.filter((o) => o.status === "new").length;

  const recentOrders = orders.slice(0, 5);

  const metrics = [
    {
      title: "Выручка",
      value: `${totalRevenue.toLocaleString("ru-RU")} ₽`,
      icon: DollarSign,
      trend: "+12%",
      description: "vs прошлый месяц",
    },
    {
      title: "Заказы",
      value: totalOrders,
      icon: ShoppingCart,
      trend: "+8%",
      description: "vs прошлый месяц",
    },
    {
      title: "Товары",
      value: totalProducts,
      icon: Package,
      trend: "+3",
      description: "новых за месяц",
    },
    {
      title: "Новые заказы",
      value: newOrdersCount,
      icon: TrendingUp,
      trend: "",
      description: "требуют обработки",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold" data-testid="text-page-title">
          Дашборд
        </h1>
        <Link href="/admin/products">
          <Button data-testid="button-add-product">
            Добавить товар
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title} data-testid={`card-metric-${metric.title.toLowerCase()}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                {metric.trend && (
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    {metric.trend}
                  </span>
                )}
                {metric.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle>Последние заказы</CardTitle>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" data-testid="button-view-all-orders">
                Все заказы
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Заказов пока нет</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentOrders.map((order) => {
                  const status = statusLabels[order.status] || statusLabels.new;
                  return (
                    <div
                      key={order.id}
                      className="flex items-center justify-between gap-4"
                      data-testid={`order-row-${order.id}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                          <Package className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium truncate">
                            #{order.id.slice(-8)}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {order.createdAt
                              ? new Date(order.createdAt).toLocaleDateString("ru-RU")
                              : "—"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={status.variant} className="shrink-0">
                          {status.label}
                        </Badge>
                        <span className="font-medium whitespace-nowrap">
                          {parseFloat(order.total as string).toLocaleString("ru-RU")} ₽
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle>Популярные товары</CardTitle>
            <Link href="/admin/products">
              <Button variant="ghost" size="sm" data-testid="button-view-all-products">
                Все товары
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {products.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Товаров пока нет</p>
              </div>
            ) : (
              <div className="space-y-4">
                {products.slice(0, 5).map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between gap-4"
                    data-testid={`product-row-${product.id}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-10 w-10 rounded-md bg-muted overflow-hidden shrink-0">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <Package className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium truncate">{product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          В наличии: {product.stock || 0} шт.
                        </p>
                      </div>
                    </div>
                    <span className="font-medium whitespace-nowrap">
                      {parseFloat(product.price as string).toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
