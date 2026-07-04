import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, ShoppingBag, Building2, Workflow } from "lucide-react";
import React from "react";
import Overview from "./Overview";
import RetailInsights from "./RetailInsights";
import Wholesale from "./Wholesale";
import WhatsAppFlows from "./WhatsAppFlows";

const Navbar: React.FC = () => {
  return (
    <nav className="flex w-full items-center justify-center py-6 px-8">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full grid grid-cols-4 h-auto p-1.5 gap-2">
          <TabsTrigger
            value="overview"
            className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-[#1ed760] data-[state=active]:text-white"
          >
            <BarChart3 className="w-4 h-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="retail"
            className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-[#1ed760] data-[state=active]:text-white"
          >
            <ShoppingBag className="w-4 h-4" />
            Retail Insights
          </TabsTrigger>
          <TabsTrigger
            value="wholesale"
            className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-[#1ed760] data-[state=active]:text-white"
          >
            <Building2 className="w-4 h-4" />
            Wholesale
          </TabsTrigger>
          <TabsTrigger
            value="whatsapp"
            className="flex items-center gap-2 px-6 py-3 data-[state=active]:bg-[#1ed760] data-[state=active]:text-white"
          >
            <Workflow className="w-4 h-4" />
            WhatsApp Flows
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <Overview />
        </TabsContent>
        <TabsContent value="retail">
          <RetailInsights />
        </TabsContent>
        <TabsContent value="wholesale">
          <Wholesale />
        </TabsContent>
        <TabsContent value="whatsapp">
          <WhatsAppFlows />
        </TabsContent>
      </Tabs>
    </nav>
  );
};

export default Navbar;
