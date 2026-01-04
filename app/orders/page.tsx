"use client";

import { useState } from "react";

const mockOrders = [
  {
    id: "ORD001",
    customer: "John Doe",
    email: "john@example.com",
    total: 20000,
    status: "completed",
    date: "2026-01-01",
    items: 3,
  },
  {
    id: "ORD002",
    customer: "Jane Smith",
    email: "jane@example.com",
    total: 78990,
    status: "pending",
    date: "2026-01-02",
    items: 2,
  },
  {
    id: "ORD003",
    customer: "Bob Johnson",
    email: "bob@example.com",
    total: 100000,
    status: "processing",
    date: "2026-01-03",
    items: 1,
  },
  {
    id: "ORD004",
    customer: "Alice Williams",
    email: "alice@example.com",
    total: 6789,
    status: "completed",
    date: "2026-01-04",
    items: 4,
  },
];

export default function OrdersPage() {
  const [orders] = useState(mockOrders);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b">
        <h1 className="text-4xl font-bold text-gray-900">Orders</h1>
        <p className="mt-2 text-gray-600">Track and manage customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600">Total Orders</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{orders.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600">Completed</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {orders.filter((o) => o.status === "completed").length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600">Pending</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">
            {orders.filter((o) => o.status === "pending").length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <p className="text-sm text-gray-600">Processing</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">
            {orders.filter((o) => o.status === "processing").length}
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">All Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-6 py-4 text-left font-bold text-gray-900">Order ID</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Customer</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Email</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Items</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Total</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left font-bold text-gray-900">Date</th>
                <th className="px-6 py-4 text-right font-bold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-semibold text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 text-gray-900">{order.customer}</td>
                  <td className="px-6 py-4 text-gray-600">{order.email}</td>
                  <td className="px-6 py-4 text-gray-900">{order.items}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    ₹{order.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{order.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded font-medium transition">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
