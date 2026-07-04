import React from "react";
import { Calendar, Download, FileText, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Reports: React.FC = () => {
  const reports = [
    {
      name: "Monthly Sales Report",
      date: "October 2025",
      type: "Sales",
      size: "2.4 MB",
      icon: BarChart3,
    },
    {
      name: "Customer Analytics",
      date: "October 2025",
      type: "Analytics",
      size: "1.8 MB",
      icon: FileText,
    },
    {
      name: "Inventory Status",
      date: "October 2025",
      type: "Inventory",
      size: "945 KB",
      icon: FileText,
    },
    {
      name: "Revenue Summary",
      date: "Q3 2025",
      type: "Financial",
      size: "3.2 MB",
      icon: BarChart3,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] p-2 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h2 className="text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-2">Reports</h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">View and download business reports</p>
      </div>

      {/* Report Filters */}
      <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-[#1a1f28] rounded-lg border border-gray-200 dark:border-[#21262d]">
          <Calendar className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          <span className="text-sm text-gray-700 dark:text-gray-300">October 2025</span>
        </div>
        <Button className="bg-[#1ed760] text-white hover:bg-[#1ca84e] text-xs md:text-sm">
          Generate Report
        </Button>
      </div>

      {/* Reports List */}
      <div className="space-y-3 md:space-y-4">
        {reports.map((report, idx) => {
          const Icon = report.icon;
          return (
            <Card key={idx} className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-3 md:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 md:gap-4 flex-1">
                    <div className="p-2 md:p-3 bg-[#1ed760]/10 rounded-lg shrink-0">
                      <Icon className="w-5 md:w-6 h-5 md:h-6 text-[#1ed760]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm md:text-base font-semibold text-gray-900 dark:text-white truncate">
                        {report.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500 dark:text-gray-400">{report.date}</span>
                        <span className="text-xs bg-[#1ed760]/10 text-[#1ed760] px-2 py-0.5 rounded">
                          {report.type}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="shrink-0"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Scheduled Reports */}
      <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
        <CardHeader>
          <CardTitle className="text-base md:text-lg font-semibold">Scheduled Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-[#111419] rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Monthly Sales Report</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Every 1st of the month at 9:00 AM</p>
              </div>
              <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                Active
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-[#111419] rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Weekly Analytics Summary</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Every Monday at 10:00 AM</p>
              </div>
              <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded">
                Active
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
