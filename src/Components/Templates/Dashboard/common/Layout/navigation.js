import {
    BadgePercent,
    LayoutDashboard,
    Package,
    Store,
    Tags,
    Truck,
    Users,
} from "lucide-react";

export const moderatorNav = [
    { label: "پیشخوان", href: "/dashboard/moderator/home", icon: LayoutDashboard },
    { label: "محصولات", href: "/dashboard/moderator/products", icon: Package },
    { label: "دسته‌بندی‌ها", href: "/dashboard/moderator/categories", icon: Tags },
    { label: "سفارشات", href: "/dashboard/moderator/orders", icon: Truck },
    { label: "کاربران", href: "/dashboard/moderator/users", icon: Users },
    { label: "فروشنده‌ها", href: "/dashboard/moderator/sellers", icon: Store },
    { label: "تخفیفات", href: "/dashboard/moderator/offs", icon: BadgePercent },
];