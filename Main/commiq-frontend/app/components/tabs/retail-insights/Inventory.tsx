import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Inventory: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] p-2 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h2 className="text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-2">Inventory</h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">Manage stock levels and inventory</p>
      </div>

      <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
        <CardHeader>
          <CardTitle className="text-base md:text-lg font-semibold">Inventory Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">Inventory management tools coming soon</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Inventory;
