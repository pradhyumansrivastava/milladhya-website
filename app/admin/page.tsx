export const dynamic = "force-dynamic";

import {
  Users,
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Package,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  // Pre-launch — no real data yet
  const stats = [
    {
      label: "Total Revenue",
      value: "₹0",
      change: "Pre-launch",
      icon: IndianRupee,
    },
    {
      label: "Pre-Orders",
      value: "0",
      change: "Launching soon",
      icon: ShoppingBag,
    },
    { label: "Waitlist Signups", value: "0", change: "Growing", icon: RefreshCw },
    { label: "Total Visitors", value: "0", change: "Pre-launch", icon: Users },
  ];

  const recentOrders = [
    {
      id: "ORD-7829",
      customer: "Rahul Sharma",
      amount: "₹1,069",
      status: "Processing",
      date: "Today, 10:45 AM",
    },
    {
      id: "ORD-7828",
      customer: "Sneha Patel",
      amount: "₹149",
      status: "Shipped",
      date: "Today, 09:12 AM",
    },
    {
      id: "ORD-7827",
      customer: "Vikram Singh",
      amount: "₹499",
      status: "Delivered",
      date: "Yesterday, 04:30 PM",
    },
    {
      id: "ORD-7826",
      customer: "Aditi Rao",
      amount: "₹338",
      status: "Pending",
      date: "Yesterday, 02:15 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-cream-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-cream-200 hidden lg:block h-screen sticky top-0">
        <div className="p-6">
          <Link
            href="/"
            className="font-display text-2xl font-bold text-green-500"
          >
            Milladhya
          </Link>
          <p className="text-xs text-brown-400 font-medium tracking-widest uppercase mt-1">
            Admin Panel
          </p>
        </div>
        <nav className="p-4 space-y-1">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-4 py-3 bg-green-50 text-green-600 rounded-xl font-medium"
          >
            <TrendingUp className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/admin/orders" className="admin-sidebar-link">
            <ShoppingBag className="w-5 h-5" />
            Orders
          </Link>
          <Link href="/admin/products" className="admin-sidebar-link">
            <Package className="w-5 h-5" />
            Products
          </Link>
          <Link href="/admin/subscriptions" className="admin-sidebar-link">
            <RefreshCw className="w-5 h-5" />
            Subscriptions
          </Link>
          <Link href="/admin/customers" className="admin-sidebar-link">
            <Users className="w-5 h-5" />
            Customers
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-green-500">
              Dashboard Overview
            </h1>
            <p className="text-brown-400 mt-1">
              Welcome back. Here's what's happening today.
            </p>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-cream-200 text-sm font-medium text-brown-500 shadow-sm">
            Last 30 Days
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white p-6 rounded-2xl border border-cream-200 shadow-sm flex items-start justify-between"
              >
                <div>
                  <p className="text-brown-400 text-sm font-medium mb-1">
                    {stat.label}
                  </p>
                  <p className="font-display text-2xl font-bold text-brown-500">
                    {stat.value}
                  </p>
                  <p className="text-green-500 text-xs font-semibold mt-2">
                    {stat.change} vs last month
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-green-500" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Orders Table */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-cream-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-cream-200 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-brown-500">
                Recent Orders
              </h2>
              <button className="text-green-500 text-sm font-semibold hover:underline">
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-cream-50 text-brown-400 text-xs uppercase tracking-wider">
                    <th className="p-4 font-semibold">Order ID</th>
                    <th className="p-4 font-semibold">Customer</th>
                    <th className="p-4 font-semibold">Date</th>
                    <th className="p-4 font-semibold">Amount</th>
                    <th className="p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-cream-50 transition-colors"
                    >
                      <td className="p-4 text-sm font-medium text-brown-500">
                        {order.id}
                      </td>
                      <td className="p-4 text-sm text-brown-500">
                        {order.customer}
                      </td>
                      <td className="p-4 text-sm text-brown-400">
                        {order.date}
                      </td>
                      <td className="p-4 text-sm font-medium text-brown-500">
                        {order.amount}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-600"
                              : order.status === "Processing"
                                ? "bg-gold-100 text-gold-600"
                                : order.status === "Shipped"
                                  ? "bg-blue-100 text-blue-600"
                                  : "bg-cream-200 text-brown-500"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-cream-200 shadow-sm p-6">
            <h2 className="font-display text-xl font-bold text-brown-500 mb-6">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 rounded-xl bg-cream-50 hover:bg-cream-100 text-brown-500 font-medium transition-colors border border-cream-200 flex justify-between items-center">
                Add New Product
                <Package className="w-4 h-4 text-brown-400" />
              </button>
              <button className="w-full text-left px-4 py-3 rounded-xl bg-cream-50 hover:bg-cream-100 text-brown-500 font-medium transition-colors border border-cream-200 flex justify-between items-center">
                Publish Blog Post
                <TrendingUp className="w-4 h-4 text-brown-400" />
              </button>
              <button className="w-full text-left px-4 py-3 rounded-xl bg-cream-50 hover:bg-cream-100 text-brown-500 font-medium transition-colors border border-cream-200 flex justify-between items-center">
                Export Monthly Report
                <RefreshCw className="w-4 h-4 text-brown-400" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
