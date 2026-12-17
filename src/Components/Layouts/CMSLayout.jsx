import { Outlet } from "react-router";
import { Toaster } from "sonner";
import { AuthProvider } from "../../context/AuthProvider";
import { DirectionProvider } from "@/Components/Ui/shadcn/direction";
import {
    SidebarInset,
    SidebarProvider,
} from "@/Components/Ui/shadcn/sidebar";
import { TooltipProvider } from "@/Components/Ui/shadcn/tooltip";
import DashboardSidebar from "@/Components/Templates/Dashboard/common/Layout/DashboardSidebar";
import DashboardHeader from "@/Components/Templates/Dashboard/common/Layout/DashboardHeader";
import { ThemeProvider } from "../Templates/Dashboard/common/ThemeProvider";

const CMSLayout = () => {
    return (
        <AuthProvider>
            <ThemeProvider >
                <Toaster position="top-right" richColors toastOptions={{
                    style: {
                        fontFamily: "YekanBakh",
                        fontWeight: 500,
                    }
                }} />
                <DirectionProvider direction="rtl">
                    <TooltipProvider>
                        <SidebarProvider>
                            <DashboardSidebar />
                            <SidebarInset className="text-foreground">
                                <DashboardHeader />
                                <section id="content" className="p-4">
                                    <Outlet />
                                </section>
                            </SidebarInset>
                        </SidebarProvider>
                    </TooltipProvider>
                </DirectionProvider>
            </ThemeProvider>
        </AuthProvider>
    );
};

export default CMSLayout;