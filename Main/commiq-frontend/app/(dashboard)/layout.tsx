import { SidebarProvider } from "@/components/ui/sidebar";
import { Suspense } from "react";
import { AppSidebar } from "../components/AppSidebar";
import Header from "../components/Header";
import PageNavbar from "../components/PageNavbar";
import Breadcrumbs from "../components/Breadcrumbs";
import MobileNavbar from "../components/MobileNavbar";

export const metadata = {
  title: "CommIQ - Dashboard",
  description: "CommIQ Analytics Dashboard",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full pt-14 md:pt-20 lg:pt-(--header-height) bg-white dark:bg-[#0a0e12] transition-colors overflow-x-hidden mb-16 md:mb-0">
        <Header />
        <Suspense fallback={<div className="h-8" />}>
          <Breadcrumbs />
        </Suspense>
        {children}
      </main>
      <Suspense fallback={<div />}>
        <MobileNavbar />
      </Suspense>
    </SidebarProvider>
  );
}
