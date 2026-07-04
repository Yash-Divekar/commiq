import React from "react";
import { TrendingUp, DollarSign, Users, ShoppingCart, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const KeyMetrics: React.FC = () => {
  const metrics = [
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

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] p-2 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h2 className="text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-2">Key Metrics</h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">Performance indicators and key business metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4">
        {metrics.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <Card
              key={idx}
              className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm hover:shadow-md transition-shadow"
            >
              <CardHeader className="pb-2 md:pb-3">
                <CardTitle className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                  {metric.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 md:space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                    {metric.value}
                  </div>
                  <div className={`${metric.bgColor} p-2 md:p-3 rounded-lg`}>
                    <Icon className={`w-4 md:w-5 h-4 md:h-5 ${metric.iconColor}`} />
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 md:w-4 h-3 md:h-4 text-green-500" />
                  <span className="text-xs md:text-sm font-medium text-green-600 dark:text-green-400">
                    {metric.change}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{metric.period}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional Insights */}
      <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
        <CardHeader>
          <CardTitle className="text-base md:text-lg font-semibold">Detailed Metrics Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-[#21262d]">
              <span className="text-gray-600 dark:text-gray-400 text-sm md:text-base">Conversion Rate</span>
              <span className="text-gray-900 dark:text-white font-semibold">3.24%</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-[#21262d]">
              <span className="text-gray-600 dark:text-gray-400 text-sm md:text-base">Cart Abandonment Rate</span>
              <span className="text-gray-900 dark:text-white font-semibold">18.5%</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-[#21262d]">
              <span className="text-gray-600 dark:text-gray-400 text-sm md:text-base">Customer Retention Rate</span>
              <span className="text-gray-900 dark:text-white font-semibold">64.2%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400 text-sm md:text-base">Average Session Duration</span>
              <span className="text-gray-900 dark:text-white font-semibold">8m 42s</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KeyMetrics;
