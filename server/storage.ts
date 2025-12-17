import {
  type User,
  type InsertUser,
  type Product,
  type InsertProduct,
  type Category,
  type InsertCategory,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type Store,
  type InsertStore,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProducts(storeId?: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  getCategories(storeId?: string): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;
  
  getOrders(storeId?: string, customerId?: string): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;
  
  getStores(): Promise<Store[]>;
  getStore(id: string): Promise<Store | undefined>;
  createStore(store: InsertStore): Promise<Store>;
  updateStoreStatus(id: string, status: string): Promise<Store | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private categories: Map<string, Category>;
  private orders: Map<string, Order>;
  private orderItems: Map<string, OrderItem>;
  private stores: Map<string, Store>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.categories = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    this.stores = new Map();
    
    this.initMockData();
  }

  private initMockData() {
    const mockCategories: Category[] = [
      { id: "cat-1", name: "Электроника", storeId: "store-1", parentId: null },
      { id: "cat-2", name: "Одежда", storeId: "store-1", parentId: null },
      { id: "cat-3", name: "Дом и сад", storeId: "store-1", parentId: null },
      { id: "cat-4", name: "Спорт", storeId: "store-1", parentId: null },
    ];
    
    mockCategories.forEach(c => this.categories.set(c.id, c));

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
    
    mockProducts.forEach(p => this.products.set(p.id, p));

    const mockStores: Store[] = [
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
        createdAt: new Date("2024-01-15"),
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
        createdAt: new Date("2024-02-20"),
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
        createdAt: new Date("2024-03-10"),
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
        createdAt: new Date("2024-04-05"),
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
        createdAt: new Date("2024-05-12"),
      },
    ];
    
    mockStores.forEach(s => this.stores.set(s.id, s));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProducts(storeId?: string): Promise<Product[]> {
    const products = Array.from(this.products.values());
    if (storeId) {
      return products.filter(p => p.storeId === storeId);
    }
    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id } as Product;
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getCategories(storeId?: string): Promise<Category[]> {
    const categories = Array.from(this.categories.values());
    if (storeId) {
      return categories.filter(c => c.storeId === storeId);
    }
    return categories;
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id } as Category;
    this.categories.set(id, category);
    return category;
  }

  async updateCategory(id: string, updates: Partial<InsertCategory>): Promise<Category | undefined> {
    const category = this.categories.get(id);
    if (!category) return undefined;
    const updated = { ...category, ...updates };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  async getOrders(storeId?: string, customerId?: string): Promise<Order[]> {
    let orders = Array.from(this.orders.values());
    if (storeId) {
      orders = orders.filter(o => o.storeId === storeId);
    }
    if (customerId) {
      orders = orders.filter(o => o.customerId === customerId);
    }
    return orders.sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      createdAt: new Date() 
    } as Order;
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    const updated = { ...order, status };
    this.orders.set(id, updated);
    return updated;
  }

  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return Array.from(this.orderItems.values()).filter(
      item => item.orderId === orderId
    );
  }

  async createOrderItem(insertItem: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const item: OrderItem = { ...insertItem, id } as OrderItem;
    this.orderItems.set(id, item);
    return item;
  }

  async getStores(): Promise<Store[]> {
    return Array.from(this.stores.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getStore(id: string): Promise<Store | undefined> {
    return this.stores.get(id);
  }

  async createStore(insertStore: InsertStore): Promise<Store> {
    const id = randomUUID();
    const store: Store = { 
      ...insertStore, 
      id, 
      createdAt: new Date() 
    } as Store;
    this.stores.set(id, store);
    return store;
  }

  async updateStoreStatus(id: string, status: string): Promise<Store | undefined> {
    const store = this.stores.get(id);
    if (!store) return undefined;
    const updated = { ...store, status };
    this.stores.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
