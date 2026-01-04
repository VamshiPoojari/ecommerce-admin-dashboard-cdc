"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../lib/api";

export default function HomePage() {
  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const totalProducts = products.length;
  const totalStock = products.reduce(
    (sum: number, p: any) => sum + (p.stock || 0),
    0
  );
  const totalValue = products.reduce(
    (sum: number, p: any) => sum + (p.price * p.stock || 0),
    0
  );

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Welcome to Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your e-commerce products, orders, and analytics</p>
      </div>

      {/* Stats Cards - REAL DATA */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalProducts}</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📦</span>
            </div>
          </div>
          <p className="text-sm text-blue-600 mt-4">Items in catalog</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Stock Units</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{totalStock.toLocaleString()}</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
          </div>
          <p className="text-sm text-green-600 mt-4">Available inventory</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Inventory Value</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">₹{(totalValue / 100000).toFixed(2)}L</p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💰</span>
            </div>
          </div>
          <p className="text-sm text-purple-600 mt-4">Total stock value</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/products"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition group"
          >
            <span className="text-3xl mr-4">📦</span>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">Manage Products</h3>
              <p className="text-sm text-gray-600">Add, edit, or delete products</p>
            </div>
          </Link>

          <Link
            href="/orders"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition group"
          >
            <span className="text-3xl mr-4">🛒</span>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">View Orders</h3>
              <p className="text-sm text-gray-600">Track and manage orders</p>
            </div>
          </Link>

          <Link
            href="/analytics"
            className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition group"
          >
            <span className="text-3xl mr-4">📊</span>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">View Analytics</h3>
              <p className="text-sm text-gray-600">Sales and stock insights</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Products */}
      {products.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {products.slice(0, 3).map((product: any) => (
              <div
                key={product._id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
              >
                <p className="font-semibold text-gray-900 truncate">
                  {product.name}
                </p>
                <p className="text-sm text-gray-600 mt-1">{product.category}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-lg font-bold text-blue-600">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      product.stock > 0
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {product.stock > 0 ? `${product.stock} qty` : "Out"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
