import { Home, LayoutGrid, ShoppingCart, User } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router'
import NavLinkItem from './Fragments/navLinkItem'

const NavigationBarLinks = [
    { id: 1, title: "خانه", link: "/", icon: <Home /> },
    { id: 2, title: "دسته‌بندی‌ها", link: "/categories", icon: <LayoutGrid /> },
    { id: 3, title: "سبد خرید", link: "/cart", icon: <ShoppingCart /> },
    { id: 4, title: "پروفایل", link: "/profile", icon: <User /> }
]

function NavigationBar() {
    return (
        <div className='w-9/10 bg-white rounded-full shadow-xl border border-secondary-200 shadow-zinc-400/30 md:hidden fixed bottom-4 right-0 left-0 m-auto z-10 h-20 overflow-hidden'>
            <div className="flex items-center size-full">
                {NavigationBarLinks.map((item) => (
                    <NavLinkItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    )
}

export default NavigationBar