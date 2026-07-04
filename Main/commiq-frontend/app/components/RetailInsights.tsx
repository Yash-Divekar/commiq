"use client";

import React from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";
import { ShoppingBag, TrendingUp, Users, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import RetailFragranceOrders from "./RetailFragranceOrders";

const RetailInsights: React.FC = () => {
  // Sample data for boutique vs e-commerce sales
  const salesComparisonData = [
    {
      day: "Mon",
      Boutique: 125000,
      "E-Commerce": 82000,
    },
    {
      day: "Tue",
      Boutique: 132000,
      "E-Commerce": 75000,
    },
    {
      day: "Wed",
      Boutique: 95000,
      "E-Commerce": 100000,
    },
    {
      day: "Thu",
      Boutique: 125000,
      "E-Commerce": 90000,
    },
    {
      day: "Fri",
      Boutique: 138000,
      "E-Commerce": 122000,
    },
    {
      day: "Sat",
      Boutique: 185000,
      "E-Commerce": 168000,
    },
    {
      day: "Sun",
      Boutique: 172000,
      "E-Commerce": 152000,
    },
  ];

  // Stats cards data
  const stats = [
    {
      title: "Total Retail Sales",
      value: "₹16,42,000",
      change: "+12.5%",
      period: "vs last period",
      icon: DollarSign,
    },
    {
      title: "New Retail Customers",
      value: "354",
      change: "+8.7%",
      period: "vs last period",
      icon: Users,
    },
    {
      title: "Boutique vs E-commerce",
      value: "1.32x",
      change: "+5.2%",
      period: "vs last month",
      icon: TrendingUp,
    },
    {
      title: "Average Store Traffic",
      value: "742/day",
      change: "+14.3%",
      period: "vs last period",
      icon: ShoppingBag,
    },
  ];

  return (
    <div className="w-full p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d]">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{stat.title}</p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                    <span className="text-green-600 dark:text-green-400 font-medium">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">{stat.period}</span>
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-950/30 p-3 rounded-full">
                  <stat.icon className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Boutique vs E-Commerce Sales Chart */}
      <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d]">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-white">Boutique vs. E-Commerce Sales (Last 7 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={salesComparisonData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2d333b" />
                <XAxis dataKey="day" tick={{ fill: '#9aa0a6', fontSize: 12 }} />
                <YAxis 
                  tick={{ fill: '#9aa0a6', fontSize: 12 }}
                  tickFormatter={(value) => value >= 1000 ? `${Math.floor(value/1000)}k` : value}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1f28',
                    border: '1px solid #21262d',
                    borderRadius: '6px',
                    color: '#e8eaed'
                  }}
                  formatter={(value) => `₹${value.toLocaleString()}`}
                />
                <Legend wrapperStyle={{ color: '#9aa0a6' }} />
                <Bar 
                  dataKey="Boutique" 
                  name="Boutique" 
                  fill="#047857" // Darker green for boutique
                />
                <Bar 
                  dataKey="E-Commerce" 
                  name="E-Commerce" 
                  fill="#10b981" // Lighter green for e-commerce
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Additional Insights and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d]">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Key Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Weekend sales significantly outperform weekdays across both channels</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Boutique sales consistently outperform e-commerce except on Wednesday</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">E-commerce growth rate (14.3%) exceeds boutique growth (9.8%)</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Average order value is 18% higher in physical stores</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d]">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Implement mid-week promotions to boost Wednesday boutique sales</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Increase cross-channel promotions during weekends to maximize sales</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Focus on mobile app conversion rate (currently 3.2% below desktop)</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 p-1 rounded-full mt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                  </svg>
                </div>
                <span className="text-gray-700 dark:text-gray-300">Test click-and-collect to bridge online shopping with in-store visits</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
      <RetailFragranceOrders />
    </div>
  );
};

export default RetailInsights;
