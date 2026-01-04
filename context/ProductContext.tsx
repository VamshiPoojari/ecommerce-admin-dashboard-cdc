"use client";

import { createContext, useContext, useState, useEffect } from "react";

type Product = {
  _id?: string;
  name: string;
  price: number;
  stock: number;
};

type ProductContextType = {
  products: Product[];
  addProduct: (product: Omit<Product, "_id">) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
};

const ProductContext = createContext<ProductContextType | null>(null);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  // Load products from MongoDB via API on first load
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      }
    }

    fetchProducts();
  }, []);

  const addProduct = async (product: Omit<Product, "_id">) => {
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      const newProduct = await res.json();
      setProducts((prev) => [...prev, newProduct]);
    } catch (error) {
      console.error("Failed to add product", error);
    }
  };

  const updateProduct = async (updatedProduct: Product) => {
    if (!updatedProduct._id) return;

    try {
      const res = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });

      const savedProduct = await res.json();

      setProducts((prev) =>
        prev.map((p) => (p._id === savedProduct._id ? savedProduct : p))
      );
    } catch (error) {
      console.error("Failed to update product", error);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      console.error("Failed to delete product", error);
    }
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used inside ProductProvider");
  }
  return context;
}
