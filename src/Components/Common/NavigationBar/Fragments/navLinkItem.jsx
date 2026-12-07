import React from 'react'
import { NavLink } from 'react-router'

function navLinkItem({ item }) {
    return (
        <NavLink
            key={item.id}
            to={item.link}
            end={item.link === "/"}
            className={({ isActive }) => `
                            relative flex-1 h-full overflow-hidden
                            flex flex-col items-center justify-center
                            transition-colors duration-300
                            ${isActive ? "text-primary-500" : "text-zinc-500"}
                        `}
        >
            {({ isActive }) => (
                <>
                    {item.icon}
                    <span className="text-xs mt-1">{item.title}</span>

                    <span
                        className={`
        absolute bottom-0 inset-x-0 mx-auto
        w-16 h-3 bg-primary-500
        [clip-path:path('M0_12_C14_12_20_0_32_0_C44_0_50_12_64_12_Z')]
        transition-transform duration-300 ease-out
        ${isActive ? "translate-y-0" : "translate-y-full"}
    `}
                    />
                </>
            )}
        </NavLink>
    )
}

export default navLinkItem