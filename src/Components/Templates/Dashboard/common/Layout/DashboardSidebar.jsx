
import { useContext } from "react";
import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/Components/Ui/shadcn/sidebar";
import NavMain from "./NavMain";
import { moderatorNav } from "./navigation";
import AuthContext from "@/context/AuthContext";

const DashboardSidebar = () => {
    const { refreshUser, Logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            await Logout();
        } catch (err) {
            console.log(`[logout component-> ]`, err);
        } finally {
            refreshUser();
            navigate("/auth", { replace: true });
        }
    };

    return (
        <Sidebar side="right" collapsible="icon">
            <SidebarHeader>
                <span className="px-2 py-1 text-sm font-bold">پنل مدیریت</span>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={moderatorNav} />
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip="خروج از حساب" onClick={logoutHandler}>
                            <LogOut />
                            <span>خروج از حساب</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
};

export default DashboardSidebar;