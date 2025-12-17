import { Switch, Route } from "wouter";
import { Provider } from "react-redux";
import { store } from "./store";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { setProducts } from "./store/slices/productsSlice";
import { setCategories } from "./store/slices/categoriesSlice";
import { setStores } from "./store/slices/storesSlice";
import { setOrders } from "./store/slices/ordersSlice";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home";
import ShopPage from "@/pages/shop/index";
import ProductPage from "@/pages/shop/product";
import CheckoutPage from "@/pages/shop/checkout";
import AccountPage from "@/pages/shop/account";
import { AdminLayout } from "@/pages/admin/layout";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminProducts from "@/pages/admin/products";
import AdminCategories from "@/pages/admin/categories";
import AdminOrders from "@/pages/admin/orders";
import { SuperAdminLayout } from "@/pages/superadmin/layout";
import SuperAdminDashboard from "@/pages/superadmin/dashboard";
import SuperAdminStores from "@/pages/superadmin/stores";
import type { Product, Category } from "@shared/schema";

const mockCategories: Category[] = [
  { id: "cat-1", name: "Электроника", storeId: "store-1", parentId: null },
  { id: "cat-2", name: "Одежда", storeId: "store-1", parentId: null },
  { id: "cat-3", name: "Дом и сад", storeId: "store-1", parentId: null },
  { id: "cat-4", name: "Спорт", storeId: "store-1", parentId: null },
];

const mockProducts: Product[] = [
  {
    id: "prod-1",
    name: "Беспроводные наушники Pro",
    description: "Высококачественный звук с активным шумоподавлением. Время работы до 30 часов.",
    price: "12990",
    image: "https://placehold.co/400x400/1a1a2e/ffffff?text=Наушники",
    categoryId: "cat-1",
    storeId: "store-1",
    stock: 25,
    status: "active",
  },
  {
    id: "prod-2",
    name: "Смартфон Galaxy Ultra",
    description: "Флагманский смартфон с камерой 200 МП и AMOLED экраном.",
    price: "89990",
    image: "https://placehold.co/400x400/16213e/ffffff?text=Смартфон",
    categoryId: "cat-1",
    storeId: "store-1",
    stock: 10,
    status: "active",
  },
  {
    id: "prod-3",
    name: "Ноутбук ProBook 15",
    description: "Мощный ноутбук для работы и игр. Intel Core i7, 16GB RAM, 512GB SSD.",
    price: "79990",
    image: "https://placehold.co/400x400/0f3460/ffffff?text=Ноутбук",
    categoryId: "cat-1",
    storeId: "store-1",
    stock: 5,
    status: "active",
  },
  {
    id: "prod-4",
    name: "Куртка зимняя Premium",
    description: "Тёплая куртка с натуральным пухом. Водоотталкивающая ткань.",
    price: "15990",
    image: "https://placehold.co/400x400/533483/ffffff?text=Куртка",
    categoryId: "cat-2",
    storeId: "store-1",
    stock: 30,
    status: "active",
  },
  {
    id: "prod-5",
    name: "Кроссовки Air Sport",
    description: "Легкие и удобные кроссовки для бега и повседневной носки.",
    price: "8990",
    image: "https://placehold.co/400x400/e94560/ffffff?text=Кроссовки",
    categoryId: "cat-4",
    storeId: "store-1",
    stock: 50,
    status: "active",
  },
  {
    id: "prod-6",
    name: "Умные часы FitWatch",
    description: "Фитнес-трекер с измерением пульса, SpO2 и GPS.",
    price: "24990",
    image: "https://placehold.co/400x400/00b4d8/ffffff?text=Часы",
    categoryId: "cat-1",
    storeId: "store-1",
    stock: 15,
    status: "active",
  },
  {
    id: "prod-7",
    name: "Кофемашина Barista Pro",
    description: "Автоматическая кофемашина с капучинатором. 15 видов напитков.",
    price: "45990",
    image: "https://placehold.co/400x400/7b2cbf/ffffff?text=Кофемашина",
    categoryId: "cat-3",
    storeId: "store-1",
    stock: 8,
    status: "active",
  },
  {
    id: "prod-8",
    name: "Гантели разборные 20кг",
    description: "Набор разборных гантелей для домашних тренировок.",
    price: "5990",
    image: "https://placehold.co/400x400/ff6b35/ffffff?text=Гантели",
    categoryId: "cat-4",
    storeId: "store-1",
    stock: 20,
    status: "active",
  },
];

const mockStores = [
  {
    id: "store-1",
    name: "TechStore Pro",
    description: "Магазин электроники и гаджетов",
    logo: null,
    ownerId: "user-1",
    status: "active",
    revenue: "1250000",
    ordersCount: 156,
    productsCount: 45,
    createdAt: "2024-01-15",
  },
  {
    id: "store-2",
    name: "Fashion House",
    description: "Модная одежда и аксессуары",
    logo: null,
    ownerId: "user-2",
    status: "active",
    revenue: "890000",
    ordersCount: 234,
    productsCount: 120,
    createdAt: "2024-02-20",
  },
  {
    id: "store-3",
    name: "Home & Garden",
    description: "Товары для дома и сада",
    logo: null,
    ownerId: "user-3",
    status: "active",
    revenue: "560000",
    ordersCount: 89,
    productsCount: 78,
    createdAt: "2024-03-10",
  },
  {
    id: "store-4",
    name: "Sports World",
    description: "Спортивные товары и экипировка",
    logo: null,
    ownerId: "user-4",
    status: "blocked",
    revenue: "120000",
    ordersCount: 23,
    productsCount: 34,
    createdAt: "2024-04-05",
  },
  {
    id: "store-5",
    name: "Beauty Shop",
    description: "Косметика и парфюмерия",
    logo: null,
    ownerId: "user-5",
    status: "active",
    revenue: "430000",
    ordersCount: 178,
    productsCount: 95,
    createdAt: "2024-05-12",
  },
];

function DataInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const categories = useAppSelector((state) => state.categories.items);
  const stores = useAppSelector((state) => state.stores.items);

  useEffect(() => {
    const isFirstLoad = products.length === 0 && categories.length === 0 && stores.length === 0;
    
    if (isFirstLoad) {
      dispatch(setProducts(mockProducts));
      dispatch(setCategories(mockCategories));
      dispatch(setStores(mockStores));
      dispatch(setOrders([]));
    }
    
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered:', registration.scope);
        })
        .catch((error) => {
          console.log('SW registration failed:', error);
        });
    }
  }, [dispatch, products.length, categories.length, stores.length]);

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/shop" component={ShopPage} />
      <Route path="/shop/product/:id" component={ProductPage} />
      <Route path="/checkout" component={CheckoutPage} />
      <Route path="/account" component={AccountPage} />
      
      <Route path="/admin">
        <AdminLayout>
          <AdminDashboard />
        </AdminLayout>
      </Route>
      <Route path="/admin/products">
        <AdminLayout>
          <AdminProducts />
        </AdminLayout>
      </Route>
      <Route path="/admin/categories">
        <AdminLayout>
          <AdminCategories />
        </AdminLayout>
      </Route>
      <Route path="/admin/orders">
        <AdminLayout>
          <AdminOrders />
        </AdminLayout>
      </Route>
      
      <Route path="/superadmin">
        <SuperAdminLayout>
          <SuperAdminDashboard />
        </SuperAdminLayout>
      </Route>
      <Route path="/superadmin/stores">
        <SuperAdminLayout>
          <SuperAdminStores />
        </SuperAdminLayout>
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <DataInitializer>
            <Toaster />
            <Router />
          </DataInitializer>
        </TooltipProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
