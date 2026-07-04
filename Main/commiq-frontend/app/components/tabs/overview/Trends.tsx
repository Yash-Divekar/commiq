import React from "react";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Trends: React.FC = () => {
  const trendData = [
    { month: "Jan", revenue: 40000, orders: 240, customers: 2400 },
    { month: "Feb", revenue: 45000, orders: 260, customers: 2800 },
    { month: "Mar", revenue: 52000, orders: 280, customers: 3200 },
    { month: "Apr", revenue: 48000, orders: 270, customers: 3000 },
    { month: "May", revenue: 61000, orders: 310, customers: 3500 },
    { month: "Jun", revenue: 68000, orders: 340, customers: 3800 },
  ];

  const trends = [
    {
      label: "Revenue Trend",
      value: "+18.2%",
      status: "up",
      description: "Increased over last month",
    },
    {
      label: "Order Trend",
      value: "+12.5%",
      status: "up",
      description: "More orders this month",
    },
    {
      label: "Bounce Rate",
      value: "-5.3%",
      status: "down",
      description: "Decreased from last month",
    },
    {
      label: "Avg Order Value",
      value: "+8.7%",
      status: "up",
      description: "Growing customer value",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] p-2 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h2 className="text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-2">Trends & Analysis</h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">Monitor business trends and growth patterns</p>
      </div>

      {/* Quick Trend Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
        {trends.map((trend, idx) => (
          <Card key={idx} className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
            <CardContent className="pt-4 md:pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs md:text-sm text-gray-600 dark:text-gray-400 font-medium">{trend.label}</span>
                {trend.status === "up" ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-green-500" />
                )}
              </div>
              <div className="text-lg md:text-2xl font-bold text-gray-900 dark:text-white mb-1">{trend.value}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{trend.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Trend Chart */}
      <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
        <CardHeader>
          <CardTitle className="text-base md:text-lg font-semibold">Revenue Trend (6 Months)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 sm:h-56 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                <XAxis dataKey="month" stroke="#a0aac0" />
                <YAxis stroke="#a0aac0" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #21262d" }}
                  labelStyle={{ color: "#f5f7fa" }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#1ed760" strokeWidth={2} dot={{ fill: "#1ed760", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Orders Trend Chart */}
      <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
        <CardHeader>
          <CardTitle className="text-base md:text-lg font-semibold">Order Volume Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 sm:h-56 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3142" />
                <XAxis dataKey="month" stroke="#a0aac0" />
                <YAxis stroke="#a0aac0" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1a1f28", border: "1px solid #21262d" }}
                  labelStyle={{ color: "#f5f7fa" }}
                />
                <Bar dataKey="orders" fill="#00d4ff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Trends;
