import { useState } from "react";
import { Search, Package, Clock, MapPin, ChevronRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateOrderStatus, setStatusFilter } from "@/store/slices/ordersSlice";
import { useToast } from "@/hooks/use-toast";

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  new: { label: "Новый", variant: "default" },
  processing: { label: "В обработке", variant: "secondary" },
  shipped: { label: "Отправлен", variant: "outline" },
  completed: { label: "Доставлен", variant: "default" },
  cancelled: { label: "Отменён", variant: "destructive" },
};

const statusOptions = [
  { value: "new", label: "Новый" },
  { value: "processing", label: "В обработке" },
  { value: "shipped", label: "Отправлен" },
  { value: "completed", label: "Доставлен" },
  { value: "cancelled", label: "Отменён" },
];

export default function AdminOrders() {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const { items: orders, statusFilter } = useAppSelector((state) => state.orders);
  const [search, setSearch] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selectedOrder = orders.find((o) => o.id === selectedOrderId);

  const handleStatusChange = (orderId: string, newStatus: string) => {
    dispatch(updateOrderStatus({ id: orderId, status: newStatus }));
    toast({ title: "Статус обновлён" });
  };

  const statusCounts = statusOptions.reduce(
    (acc, status) => {
      acc[status.value] = orders.filter((o) => o.status === status.value).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold" data-testid="text-page-title">
          Заказы
        </h1>
        <Badge variant="secondary">
          Всего: {orders.length} заказов
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={statusFilter === null ? "default" : "outline"}
          size="sm"
          onClick={() => dispatch(setStatusFilter(null))}
          data-testid="button-filter-all"
        >
          Все ({orders.length})
        </Button>
        {statusOptions.map((status) => (
          <Button
            key={status.value}
            variant={statusFilter === status.value ? "default" : "outline"}
            size="sm"
            onClick={() => dispatch(setStatusFilter(status.value))}
            data-testid={`button-filter-${status.value}`}
          >
            {status.label} ({statusCounts[status.value]})
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Поиск по номеру заказа..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="input-search-orders"
            />
          </div>
        </CardHeader>
        <CardContent>
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-medium mb-1">Заказы не найдены</h3>
              <p className="text-muted-foreground text-sm">
                {orders.length === 0
                  ? "Заказов пока нет"
                  : "Попробуйте изменить фильтры"}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredOrders.map((order) => {
                const status = statusLabels[order.status] || statusLabels.new;
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-4 p-4 border rounded-md hover-elevate cursor-pointer"
                    onClick={() => setSelectedOrderId(order.id)}
                    data-testid={`card-order-${order.id}`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                        <Package className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium">#{order.id.slice(-8)}</p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {order.createdAt
                              ? new Date(order.createdAt).toLocaleDateString("ru-RU")
                              : "—"}
                          </span>
                          <span>{order.items.length} товаров</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={status.variant}>{status.label}</Badge>
                      <span className="font-bold whitespace-nowrap">
                        {parseFloat(order.total as string).toLocaleString("ru-RU")} ₽
                      </span>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Sheet
        open={!!selectedOrderId}
        onOpenChange={(open) => !open && setSelectedOrderId(null)}
      >
        <SheetContent className="sm:max-w-lg">
          {selectedOrder && (
            <>
              <SheetHeader>
                <SheetTitle>Заказ #{selectedOrder.id.slice(-8)}</SheetTitle>
              </SheetHeader>
              <div className="space-y-6 mt-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted-foreground">Статус</span>
                  <Select
                    value={selectedOrder.status}
                    onValueChange={(value) =>
                      handleStatusChange(selectedOrder.id, value)
                    }
                  >
                    <SelectTrigger className="w-40" data-testid="select-order-status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted-foreground">Дата</span>
                  <span>
                    {selectedOrder.createdAt
                      ? new Date(selectedOrder.createdAt).toLocaleString("ru-RU")
                      : "—"}
                  </span>
                </div>

                <Separator />

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Адрес доставки</span>
                  </div>
                  <p className="text-muted-foreground">
                    {selectedOrder.shippingAddress || "Не указан"}
                  </p>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Товары</h4>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center shrink-0">
                            <Package className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate">{item.productName}</p>
                            <p className="text-sm text-muted-foreground">
                              {item.quantity} × {parseFloat(item.price as string).toLocaleString("ru-RU")} ₽
                            </p>
                          </div>
                        </div>
                        <span className="font-medium whitespace-nowrap">
                          {(parseFloat(item.price as string) * item.quantity).toLocaleString(
                            "ru-RU"
                          )}{" "}
                          ₽
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between text-lg font-bold">
                  <span>Итого</span>
                  <span>
                    {parseFloat(selectedOrder.total as string).toLocaleString("ru-RU")} ₽
                  </span>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
