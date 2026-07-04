import React from "react";
import { BadgeCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fragrances = [
  { name: "Noir Élégance - Eau de Parfum 100ml", units: 1847 },
  { name: "Rose Mystique - Eau de Parfum 50ml", units: 1623 },
  { name: "Amber Velvet - Eau de Toilette 75ml", units: 1456 },
  { name: "Orchid Dream - Parfum Intense 30ml", units: 1289 },
  { name: "Citrus Bloom - Eau Fraîche 100ml", units: 1134 },
];
const maxUnits = Math.max(...fragrances.map(f => f.units));

const orders = [
  {
    phone: "+91 98765 43210",
    fragrance: "Noir Élégance - EDP 100ml",
    price: "₹8,999",
    time: "2 min ago",
  },
  {
    phone: "+91 87654 32109",
    fragrance: "Rose Mystique - EDP 50ml",
    price: "₹6,499",
    time: "5 min ago",
  },
  {
    phone: "+91 76543 21098",
    fragrance: "Amber Velvet - EDT 75ml",
    price: "₹4,999",
    time: "12 min ago",
  },
];

const RetailFragranceOrders: React.FC = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
    {/* Top Selling Fragrances */}
    <Card>
      <CardHeader>
        <CardTitle>Top Selling Fragrances</CardTitle>
      </CardHeader>
      <CardContent>
        {fragrances.map((f, i) => (
          <div key={i} className="mb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-700">{f.name}</span>
              <span className="text-gray-500 font-medium">{f.units} units</span>
            </div>
            <div className="w-full h-3 bg-green-50 rounded-full">
              <div
                className="h-3 rounded-full bg-linear-to-r from-[#10b981] to-[#1ed760]"
                style={{ width: `${(f.units / maxUnits) * 100}%` } as React.CSSProperties}
              ></div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>

    {/* Recent Orders */}
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
          {orders.map((o, i) => (
            <div key={i} className="flex flex-col gap-1 bg-green-50/40 rounded-xl p-4 border border-green-50">
              <div className="flex items-center gap-2 text-green-700 font-medium">
                <BadgeCheck className="w-5 h-5" />
                New order from {o.phone}
              </div>
              <div className="text-gray-700">{o.fragrance}</div>
              <div className="flex items-center gap-3 mt-1">
                <Badge className="bg-[#1ed760] text-white">{o.price}</Badge>
                <span className="text-gray-500 text-xs">{o.time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

export default RetailFragranceOrders;
