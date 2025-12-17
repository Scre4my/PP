import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertProductSchema, 
  insertCategorySchema, 
  insertOrderSchema, 
  insertStoreSchema,
  insertOrderItemSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/products", async (req, res) => {
    try {
      const storeId = req.query.storeId as string | undefined;
      const products = await storage.getProducts(storeId);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validationResult = insertProductSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      const product = await storage.createProduct(validationResult.data);
      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to create product" });
    }
  });

  app.patch("/api/products/:id", async (req, res) => {
    try {
      const validationResult = insertProductSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      const product = await storage.updateProduct(req.params.id, validationResult.data);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      const storeId = req.query.storeId as string | undefined;
      const categories = await storage.getCategories(storeId);
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:id", async (req, res) => {
    try {
      const category = await storage.getCategory(req.params.id);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch category" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const validationResult = insertCategorySchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      const category = await storage.createCategory(validationResult.data);
      res.status(201).json(category);
    } catch (error) {
      res.status(500).json({ error: "Failed to create category" });
    }
  });

  app.patch("/api/categories/:id", async (req, res) => {
    try {
      const validationResult = insertCategorySchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      const category = await storage.updateCategory(req.params.id, validationResult.data);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ error: "Failed to update category" });
    }
  });

  app.delete("/api/categories/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCategory(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete category" });
    }
  });

  app.get("/api/orders", async (req, res) => {
    try {
      const storeId = req.query.storeId as string | undefined;
      const customerId = req.query.customerId as string | undefined;
      const orders = await storage.getOrders(storeId, customerId);
      
      const ordersWithItems = await Promise.all(
        orders.map(async (order) => ({
          ...order,
          createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
          items: await storage.getOrderItems(order.id),
        }))
      );
      
      res.json(ordersWithItems);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      const items = await storage.getOrderItems(order.id);
      res.json({ 
        ...order, 
        createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
        items 
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const { items, ...orderData } = req.body;
      const validationResult = insertOrderSchema.safeParse(orderData);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      
      const order = await storage.createOrder(validationResult.data);
      
      if (items && Array.isArray(items)) {
        for (const item of items) {
          const itemValidation = insertOrderItemSchema.safeParse({
            ...item,
            orderId: order.id,
          });
          if (itemValidation.success) {
            await storage.createOrderItem(itemValidation.data);
          }
        }
      }
      
      const orderItems = await storage.getOrderItems(order.id);
      res.status(201).json({ 
        ...order, 
        createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
        items: orderItems 
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const statusSchema = z.object({ status: z.string() });
      const validationResult = statusSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      const order = await storage.updateOrderStatus(req.params.id, validationResult.data.status);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json({
        ...order,
        createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to update order status" });
    }
  });

  app.get("/api/stores", async (req, res) => {
    try {
      const stores = await storage.getStores();
      const serializedStores = stores.map(store => ({
        ...store,
        createdAt: store.createdAt instanceof Date ? store.createdAt.toISOString() : store.createdAt,
      }));
      res.json(serializedStores);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stores" });
    }
  });

  app.get("/api/stores/:id", async (req, res) => {
    try {
      const store = await storage.getStore(req.params.id);
      if (!store) {
        return res.status(404).json({ error: "Store not found" });
      }
      res.json({
        ...store,
        createdAt: store.createdAt instanceof Date ? store.createdAt.toISOString() : store.createdAt,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch store" });
    }
  });

  app.post("/api/stores", async (req, res) => {
    try {
      const validationResult = insertStoreSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      const store = await storage.createStore(validationResult.data);
      res.status(201).json({
        ...store,
        createdAt: store.createdAt instanceof Date ? store.createdAt.toISOString() : store.createdAt,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to create store" });
    }
  });

  app.patch("/api/stores/:id/status", async (req, res) => {
    try {
      const statusSchema = z.object({ status: z.string() });
      const validationResult = statusSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ error: validationResult.error.errors });
      }
      const store = await storage.updateStoreStatus(req.params.id, validationResult.data.status);
      if (!store) {
        return res.status(404).json({ error: "Store not found" });
      }
      res.json({
        ...store,
        createdAt: store.createdAt instanceof Date ? store.createdAt.toISOString() : store.createdAt,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to update store status" });
    }
  });

  return httpServer;
}
