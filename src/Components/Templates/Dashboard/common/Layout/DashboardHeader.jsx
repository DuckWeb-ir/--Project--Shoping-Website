import { Link, useLocation } from "react-router";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/Components/Ui/shadcn/breadcrumb";
import { Separator } from "@/Components/Ui/shadcn/separator";
import { SidebarTrigger } from "@/Components/Ui/shadcn/sidebar";
import { moderatorNav } from "./navigation";
import ModeToggle from "./ModeToggle";

const DashboardHeader = () => {
    const { pathname } = useLocation();

    const currentItem = moderatorNav.find(
        (item) => pathname === item.href || pathname.startsWith(item.href + "/"),
    );

    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-4 text-foreground">
            <SidebarTrigger className="-ms-1 " />
            <Separator orientation="vertical" className="me-2 self-center! data-[orientation=vertical]:h-6" />
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem className="hidden md:block">
                        <BreadcrumbLink render={<Link to="/dashboard/moderator/home" />}>
                            داشبورد
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="hidden md:block" />
                    <BreadcrumbItem>
                        <BreadcrumbPage>{currentItem?.label ?? "داشبورد"}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <ModeToggle className="ms-auto" />
        </header>
    );
};

export default DashboardHeader;