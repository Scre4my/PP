import { useState } from "react";
import {
  Search,
  Store,
  MoreHorizontal,
  Ban,
  CheckCircle,
  Eye,
  Calendar,
  Package,
  ShoppingCart,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateStoreStatus } from "@/store/slices/storesSlice";
import { useToast } from "@/hooks/use-toast";

export default function SuperAdminStores() {
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const stores = useAppSelector((state) => state.stores.items);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [blockDialogOpen, setBlockDialogOpen] = useState(false);
  const [storeToBlock, setStoreToBlock] = useState<string | null>(null);

  const filteredStores = stores.filter((store) => {
    const matchesSearch = store.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || store.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selectedStore = stores.find((s) => s.id === selectedStoreId);

  const handleStatusChange = (storeId: string, newStatus: string) => {
    dispatch(updateStoreStatus({ id: storeId, status: newStatus }));
    toast({
      title: newStatus === "blocked" ? "Магазин заблокирован" : "Магазин разблокирован",
    });
    setBlockDialogOpen(false);
    setStoreToBlock(null);
  };

  const openBlockDialog = (storeId: string) => {
    setStoreToBlock(storeId);
    setBlockDialogOpen(true);
  };

  const activeCount = stores.filter((s) => s.status === "active").length;
  const blockedCount = stores.filter((s) => s.status === "blocked").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold" data-testid="text-page-title">
          Управление магазинами
        </h1>
        <Badge variant="secondary">
          Всего: {stores.length} магазинов
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={statusFilter === null ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter(null)}
          data-testid="button-filter-all"
        >
          Все ({stores.length})
        </Button>
        <Button
          variant={statusFilter === "active" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("active")}
          data-testid="button-filter-active"
        >
          Активные ({activeCount})
        </Button>
        <Button
          variant={statusFilter === "blocked" ? "default" : "outline"}
          size="sm"
          onClick={() => setStatusFilter("blocked")}
          data-testid="button-filter-blocked"
        >
          Заблокированные ({blockedCount})
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Поиск магазинов..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="input-search-stores"
            />
          </div>
        </CardHeader>
        <CardContent>
          {filteredStores.length === 0 ? (
            <div className="text-center py-12">
              <Store className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-medium mb-1">Магазины не найдены</h3>
              <p className="text-muted-foreground text-sm">
                {stores.length === 0
                  ? "Магазинов пока нет"
                  : "Попробуйте изменить фильтры"}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Магазин</TableHead>
                    <TableHead>Статус</TableHead>
                    <TableHead className="text-right">Товары</TableHead>
                    <TableHead className="text-right">Заказы</TableHead>
                    <TableHead className="text-right">Выручка</TableHead>
                    <TableHead className="text-right">Действия</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStores.map((store) => (
                    <TableRow key={store.id} data-testid={`row-store-${store.id}`}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shrink-0">
                            {store.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate max-w-[200px]">
                              {store.name}
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {store.createdAt
                                ? new Date(store.createdAt).toLocaleDateString("ru-RU")
                                : "—"}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={store.status === "active" ? "default" : "destructive"}
                        >
                          {store.status === "active" ? "Активен" : "Заблокирован"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {store.productsCount || 0}
                      </TableCell>
                      <TableCell className="text-right">
                        {store.ordersCount || 0}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {parseFloat(store.revenue as string || "0").toLocaleString("ru-RU")} ₽
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              data-testid={`button-actions-${store.id}`}
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => setSelectedStoreId(store.id)}
                              data-testid={`button-view-${store.id}`}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              Просмотреть
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {store.status === "active" ? (
                              <DropdownMenuItem
                                className="text-destructive"
                                onClick={() => openBlockDialog(store.id)}
                                data-testid={`button-block-${store.id}`}
                              >
                                <Ban className="h-4 w-4 mr-2" />
                                Заблокировать
                              </DropdownMenuItem>
                            ) : (
                              <DropdownMenuItem
                                onClick={() => handleStatusChange(store.id, "active")}
                                data-testid={`button-unblock-${store.id}`}
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Разблокировать
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Sheet
        open={!!selectedStoreId}
        onOpenChange={(open) => !open && setSelectedStoreId(null)}
      >
        <SheetContent className="sm:max-w-lg">
          {selectedStore && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {selectedStore.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span>{selectedStore.name}</span>
                    <Badge
                      variant={selectedStore.status === "active" ? "default" : "destructive"}
                      className="ml-2"
                    >
                      {selectedStore.status === "active" ? "Активен" : "Заблокирован"}
                    </Badge>
                  </div>
                </SheetTitle>
              </SheetHeader>

              <div className="space-y-6 mt-6">
                {selectedStore.description && (
                  <p className="text-muted-foreground">{selectedStore.description}</p>
                )}

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-md bg-muted">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <Package className="h-4 w-4" />
                      Товары
                    </div>
                    <p className="text-2xl font-bold">{selectedStore.productsCount || 0}</p>
                  </div>
                  <div className="p-4 rounded-md bg-muted">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <ShoppingCart className="h-4 w-4" />
                      Заказы
                    </div>
                    <p className="text-2xl font-bold">{selectedStore.ordersCount || 0}</p>
                  </div>
                  <div className="p-4 rounded-md bg-muted col-span-2">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <DollarSign className="h-4 w-4" />
                      Выручка
                    </div>
                    <p className="text-2xl font-bold">
                      {parseFloat(selectedStore.revenue as string || "0").toLocaleString("ru-RU")} ₽
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Дата регистрации</span>
                    <span>
                      {selectedStore.createdAt
                        ? new Date(selectedStore.createdAt).toLocaleDateString("ru-RU")
                        : "—"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">ID владельца</span>
                    <span className="font-mono text-sm">{selectedStore.ownerId}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex gap-3">
                  {selectedStore.status === "active" ? (
                    <Button
                      variant="destructive"
                      className="flex-1"
                      onClick={() => openBlockDialog(selectedStore.id)}
                      data-testid="button-block-store"
                    >
                      <Ban className="h-4 w-4 mr-2" />
                      Заблокировать
                    </Button>
                  ) : (
                    <Button
                      className="flex-1"
                      onClick={() => handleStatusChange(selectedStore.id, "active")}
                      data-testid="button-unblock-store"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Разблокировать
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog open={blockDialogOpen} onOpenChange={setBlockDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Заблокировать магазин?</AlertDialogTitle>
            <AlertDialogDescription>
              Магазин будет заблокирован и не сможет принимать заказы. Владелец получит уведомление о блокировке.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => storeToBlock && handleStatusChange(storeToBlock, "blocked")}
              className="bg-destructive text-destructive-foreground"
              data-testid="button-confirm-block"
            >
              Заблокировать
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
