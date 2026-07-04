import React from "react";
import { Package, Star, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Products: React.FC = () => {
  const products = [
    {
      id: 1,
      name: "Floral Essence Perfume",
      category: "Fragrances",
      sku: "FE-001",
      stock: 245,
      rating: 4.8,
      sales: 1250,
      status: "In Stock",
    },
    {
      id: 2,
      name: "Woody Delight Cologne",
      category: "Fragrances",
      sku: "WD-002",
      stock: 180,
      rating: 4.6,
      sales: 980,
      status: "In Stock",
    },
    {
      id: 3,
      name: "Fresh Citrus Spray",
      category: "Fragrances",
      sku: "FC-003",
      stock: 45,
      rating: 4.3,
      sales: 320,
      status: "Low Stock",
    },
    {
      id: 4,
      name: "Premium Gift Set",
      category: "Bundles",
      sku: "PG-004",
      stock: 89,
      rating: 4.9,
      sales: 560,
      status: "In Stock",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#0a0e12] p-2 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      <div>
        <h2 className="text-lg md:text-2xl font-semibold text-gray-900 dark:text-white mb-2">Products</h2>
        <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">Manage your product catalog and inventory</p>
      </div>

      {/* Products Table */}
      <Card className="bg-white dark:bg-[#1a1f28] border-gray-200 dark:border-[#21262d] shadow-sm">
        <CardHeader>
          <CardTitle className="text-base md:text-lg font-semibold">Product Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs md:text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-[#21262d]">
                  <th className="text-left py-3 px-3 md:px-4 font-semibold text-gray-900 dark:text-white">Product</th>
                  <th className="text-left py-3 px-3 md:px-4 font-semibold text-gray-900 dark:text-white hidden sm:table-cell">Category</th>
                  <th className="text-left py-3 px-3 md:px-4 font-semibold text-gray-900 dark:text-white hidden md:table-cell">Stock</th>
                  <th className="text-left py-3 px-3 md:px-4 font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Rating</th>
                  <th className="text-left py-3 px-3 md:px-4 font-semibold text-gray-900 dark:text-white hidden lg:table-cell">Sales</th>
                  <th className="text-left py-3 px-3 md:px-4 font-semibold text-gray-900 dark:text-white">Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="odd:bg-white dark:odd:bg-[#111419] even:bg-gray-50 dark:even:bg-[#0a0e12] border-b border-gray-200 dark:border-[#21262d]">
                    <td className="py-3 px-3 md:px-4 text-gray-900 dark:text-gray-200">
                      <div className="font-medium">{product.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{product.sku}</div>
                    </td>
                    <td className="py-3 px-3 md:px-4 text-gray-900 dark:text-gray-200 hidden sm:table-cell">{product.category}</td>
                    <td className="py-3 px-3 md:px-4 text-gray-900 dark:text-gray-200 hidden md:table-cell">{product.stock} units</td>
                    <td className="py-3 px-3 md:px-4 text-gray-900 dark:text-gray-200 hidden lg:table-cell">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>{product.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 md:px-4 text-gray-900 dark:text-gray-200 hidden lg:table-cell">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-green-500" />
                        <span>{product.sales}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 md:px-4">
                      <Badge className={product.status === "In Stock" ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" : "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400"}>
                        {product.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Products;
