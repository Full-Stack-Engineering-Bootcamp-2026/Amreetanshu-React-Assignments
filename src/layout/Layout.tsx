import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppSidebar from "@/components/app-sidebar";
import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Layout() {
  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">

        
        <AppSidebar />

          
        <div className="flex flex-col flex-1">

          <Navbar />

          <main className="flex-1 p-6 overflow-auto">
            <Outlet />
          </main>

          <Footer />

        </div>

      </div>
    </SidebarProvider>
  );
}