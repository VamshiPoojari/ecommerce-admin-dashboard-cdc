"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../lib/api";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function AnalyticsPage() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  // Calculate stats from real products
  const totalProducts = products.length;
  const totalStock = products.reduce(
    (sum: number, p: any) => sum + (p.stock || 0),
    0
  );
  const totalValue = products.reduce(
    (sum: number, p: any) => sum + (p.price * p.stock || 0),
    0
  );
  const avgPrice =
    totalProducts > 0
      ? (
          products.reduce((sum: number, p: any) => sum + (p.price || 0), 0) /
          totalProducts
        ).toFixed(2)
      : 0;

  // Category Distribution (Real Data)
  const categoryCount = products.reduce(
    (acc: any, product: any) => {
      const cat = product.category || "Other";
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    },
    {}
  );

  const categoryData = Object.entries(categoryCount).map(([name, value]) => ({
    name,
    value,
  }));

  // Stock Levels (Real Data - Top 10 products)
  const stockData = products
    .sort((a: any, b: any) => b.stock - a.stock)
    .slice(0, 10)
    .map((p: any) => ({
      product: p.name.length > 15 ? p.name.substring(0, 15) + "..." : p.name,
      stock: p.stock || 0,
    }));

  // Price Distribution (Top 10 products by price)
  const priceData = products
    .sort((a: any, b: any) => b.price - a.price)
    .slice(0, 10)
    .map((p: any) => ({
      product: p.name.length > 15 ? p.name.substring(0, 15) + "..." : p.name,
      price: p.price || 0,
    }));

  const renderCustomLabel = (entry: any) => {
    const { name, value } = entry;
    if (typeof value === "number") {
      return `${name} (${value})`;
    }
    return name;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b">
        <h1 className="text-4xl font-bold text-gray-900">Analytics</h1>
        <p className="mt-2 text-gray-600">Product inventory insights</p>
      </div>

      {/* Summary Cards - Real Data */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Total Products</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalProducts}</p>
          <p className="text-sm text-blue-600 mt-2">📦 Items in catalog</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Total Stock Value</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            ₹{(totalValue / 100000).toFixed(2)}L
          </p>
          <p className="text-sm text-green-600 mt-2">💰 Inventory value</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Avg Product Price</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">₹{avgPrice}</p>
          <p className="text-sm text-orange-600 mt-2">Per item</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600">Total Stock Units</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {totalStock.toLocaleString()}
          </p>
          <p className="text-sm text-purple-600 mt-2">📊 Available qty</p>
        </div>
      </div>

      {/* Stock and Category Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Stock Levels (Real Data) */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Top Products by Stock
          </h2>
          {stockData.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="product" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="stock"
                  fill="#3B82F6"
                  name="Stock Quantity"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No products added yet
            </p>
          )}
        </div>

        {/* Category Distribution (Real Data) */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Products by Category
          </h2>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomLabel}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No categories yet
            </p>
          )}
        </div>
      </div>

      {/* Price Distribution */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Top Products by Price
        </h2>
        {priceData.length > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="product" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="price" fill="#F59E0B" name="Price (₹)" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-8">
            No products added yet
          </p>
        )}
      </div>

      {/* Detailed Product Table */}
      {products.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900">
              All Products Summary
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="px-6 py-4 text-left font-bold text-gray-900">
                    Product Name
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">
                    Stock
                  </th>
                  <th className="px-6 py-4 text-left font-bold text-gray-900">
                    Total Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product: any) => (
                  <tr key={product._id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      ₹{product.price.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-gray-900">
                      <span className={`font-semibold ${product.stock < 10 ? 'text-red-600' : 'text-green-600'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      ₹{(product.price * product.stock).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
