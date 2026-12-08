import { NavLink } from 'react-router';

function NavLinkItem({ link }) {
    const Icon = link.icon;

    return (
        <NavLink
            to={link.href}
            className={({ isActive }) => `
            group relative
            flex h-full items-center
            gap-1.5 
            whitespace-nowrap
            text-xs lg:text-sm font-bold
            transition-colors

            after:absolute
            after:bottom-0
            after:right-0
            after:h-0.5
            after:bg-primary-500
            after:transition-all

            ${isActive
                    ? "text-primary-600 after:w-full"
                    : "text-gray-600 after:w-0 hover:text-primary-600 group-hover:after:w-full"
                }
        `}
        >
            <Icon
                className="
                size-[17px]
                transition-colors
                group-hover:text-primary-500
            "
            />

            <span>{link.title}</span>
        </NavLink>
    );
}

export default NavLinkItem