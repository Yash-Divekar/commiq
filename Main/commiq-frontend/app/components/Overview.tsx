"use client";

import React from "react";
import { TrendingUp, DollarSign, Users, ShoppingCart, Award } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Overview: React.FC = () => {
  const stats = [
    {
      title: "Total Revenue",
      value: "₹24,87,000",
      change: "+16.3%",
      period: "vs last period",
      icon: DollarSign,
      bgColor: "bg-green-50 dark:bg-green-950/30",
      iconColor: "text-green-600 dark:text-green-400",
    },
    {
      title: "New Customers",
      value: "892",
      change: "+12.8%",
      period: "vs last period",
      icon: Users,
      bgColor: "bg-green-50 dark:bg-green-950/30",
      iconColor: "text-green-600 dark:text-green-400",
    },
    {
      title: "Average Order Value",
      value: "₹4,850",
      change: "+8.4%",
      period: "vs last period",
      icon: ShoppingCart,
      bgColor: "bg-green-50 dark:bg-green-950/30",
      iconColor: "text-green-600 dark:text-green-400",
    },
    {
      title: "Loyalty Points Issued",
      value: "24,870",
      change: "+18.2%",
      period: "vs last period",
      icon: Award,
      bgColor: "bg-green-50 dark:bg-green-950/30",
      iconColor: "text-green-600 dark:text-green-400",
    },
  ];

  const revenueData = [
    { date: "Oct 06", value: 250000 },
    { date: "Oct 07", value: 310000 },
    { date: "Oct 08", value: 290000 },
    { date: "Oct 09", value: 350000 },
    { date: "Oct 10", value: 300000 },
    { date: "Oct 11", value: 430000 },
    { date: "Oct 12", value: 500000 },
  ];

  const salesChannelData = [
    { name: "B2B Wholesale", value: 40, color: "#10b981" },
    { name: "Boutique Stores", value: 35, color: "#047857" },
    { name: "E-Commerce", value: 25, color: "#34d399" },
  ];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] p-2 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Page Header */}
      <div className="mb-4 md:mb-8 px-2 sm:px-0">
        <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-1 md:mb-2">Dashboard Overview</h1>
        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400">Welcome back! Here's your business performance at a glance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3 md:gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-200 bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] hover:border-green-400 dark:hover:border-green-600">
            <CardContent className="p-3 md:p-4 lg:p-6">
              <div className="flex items-start justify-between gap-2 md:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mb-1 md:mb-2 font-medium truncate">{stat.title}</p>
                  <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2 md:mb-3 overflow-wrap-break-word">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1 md:gap-2 text-xs md:text-sm flex-wrap">
                    <TrendingUp className="w-3 md:w-4 h-3 md:h-4 text-green-600 dark:text-green-400 shrink-0" />
                    <span className="text-green-600 dark:text-green-400 font-semibold">
                      {stat.change}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">{stat.period}</span>
                  </div>
                </div>
                <div className={`${stat.bgColor} p-2 md:p-3 lg:p-4 rounded-lg shrink-0`}>
                  <stat.icon className={`w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 ${stat.iconColor}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-6">
        {/* Revenue Over Time Chart */}
        <Card className="lg:col-span-2 bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-2 md:pb-4 border-b border-gray-100 dark:border-[#21262d] gap-2 md:gap-4 p-3 md:p-6">
            <div className="min-w-0">
              <CardTitle className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">Revenue Over Time</CardTitle>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-0.5 md:mt-1">Total sales and growth metrics</p>
            </div>
            <Select defaultValue="7">
              <SelectTrigger className="w-full sm:w-auto sm:min-w-32 bg-gray-50 dark:bg-[#0a0e12] border-gray-200 dark:border-[#21262d] text-gray-900 dark:text-white text-xs md:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d]">
                <SelectItem value="7">7 Days</SelectItem>
                <SelectItem value="30">30 Days</SelectItem>
                <SelectItem value="90">90 Days</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="pt-3 md:pt-6 p-2 md:p-6">

          {/* Simple Line Chart */}
          <div className="h-48 sm:h-56 md:h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d333b" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tick={{ fill: '#9aa0a6', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  tick={{ fill: '#9aa0a6', fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  width={40}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1f28',
                    border: '1px solid #21262d',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    color: '#e8eaed',
                    fontSize: '12px'
                  }}
                  formatter={(value: number) => `₹${value.toLocaleString()}`}
                  labelStyle={{ color: '#9aa0a6' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#1ed760" 
                  strokeWidth={2}
                  dot={{ fill: '#1ed760', strokeWidth: 1, r: 3, stroke: '#1a1f28' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          </CardContent>
        </Card>

        {/* Sales by Channel Chart */}
        <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="border-b border-gray-100 dark:border-[#21262d] p-3 md:p-6">
            <CardTitle className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">Sales by Channel</CardTitle>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-0.5 md:mt-1">Distribution across channels</p>
          </CardHeader>
          <CardContent className="pt-3 md:pt-6 p-2 md:p-6">
            {/* Donut Chart */}
            <div className="flex items-center justify-center mb-4 md:mb-6 overflow-x-auto">
              <ResponsiveContainer width={250} height={200}>
                <PieChart>
                  <Pie
                    data={salesChannelData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {salesChannelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1f28',
                      border: '1px solid #21262d',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                      color: '#e8eaed',
                      fontSize: '12px'
                    }}
                    formatter={(value: number) => `${value}%`}
                    labelStyle={{ color: '#9aa0a6' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="space-y-2 md:space-y-3">
              {salesChannelData.map((channel, index) => {
                const colorMap: Record<string, string> = {
                  "#10b981": "bg-emerald-500",
                  "#047857": "bg-emerald-700",
                  "#34d399": "bg-emerald-400",
                };
                const colorClass = colorMap[channel.color] || "bg-gray-400";
                return (
                  <div key={index} className="flex items-center gap-2 md:gap-3 p-1.5 md:p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-[#111419] transition-colors">
                    <div className={`w-2 md:w-3 h-2 md:h-3 rounded-full shrink-0 ${colorClass}`}></div>
                    <span className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{channel.name}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Overview;
