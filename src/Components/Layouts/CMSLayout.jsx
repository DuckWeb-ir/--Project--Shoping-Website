import { Outlet } from "react-router";
import { Toaster } from "sonner";
import { AuthProvider } from "../../context/AuthProvider";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/Components/Ui/shadcn/sidebar";
import { TooltipProvider } from "@/Components/Ui/shadcn/tooltip";
import DashboardSidebar from "@/Components/Templates/Dashboard/common/Layout/DashboardSidebar";

const CMSLayout = () => {
    return (
        <AuthProvider>
            <Toaster position="top-right" richColors toastOptions={{
                style: {
                    fontFamily: "YekanBakh",
                    fontWeight: 500,
                }
            }} />
            <TooltipProvider>
                <SidebarProvider>
                    <DashboardSidebar />
                    <SidebarInset className="bg-zinc-50">
                        <section id="content" className="p-4">
                            <SidebarTrigger />
                            <Outlet />
                        </section>
                    </SidebarInset>
                </SidebarProvider>
            </TooltipProvider>
        </AuthProvider>
    );
};

export default CMSLayout;