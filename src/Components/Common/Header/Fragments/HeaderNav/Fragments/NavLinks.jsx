import { Home, Info, Percent, Phone, ShoppingBag, BookText } from 'lucide-react'
import NavLinkItem from './NavLinkItem';

function NavLinks() {
    const navLinks = [
        {
            title: "صفحه اصلی",
            href: "/",
            icon: Home,
        },
        {
            title: "فروشگاه",
            href: "/shop",
            icon: ShoppingBag,
        },
        {
            title: "تخفیف‌ها",
            href: "/discounts",
            icon: Percent,
        },
        {
            title: "مقالات",
            href: "/articles",
            icon: BookText,
        },
        {
            title: "درباره ما",
            href: "/about-us",
            icon: Info,
        },
        {
            title: "تماس با ما",
            href: "/contact-us",
            icon: Phone,
        },
    ];

    return (
        <div className="flex h-full items-center  gap-5 lg:gap-7 ">
            {navLinks.map((link) => (
                <NavLinkItem key={link.href} link={link} />
            ))}
        </div>
    )
}

export default NavLinks