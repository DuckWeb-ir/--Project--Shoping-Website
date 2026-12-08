import { Layers } from 'lucide-react'
import React from 'react'
import Button from '../../../../Ui/Btn';
import NavLinks from './Fragments/NavLinks';

function HeaderNav() {
    return (
        <div>
            <div dir="rtl" className="relative z-10 hidden md:block">
                <nav
                    className=" mx-auto h-14 w-[85%] border-b border-gray-200 bg-white "
                >
                    <div className="container mx-auto flex h-full items-center px-3">

                        {/* Category CTA */}
                        <Button variant="primary" icon={<Layers />}  >

                            دسته‌بندی کالاها

                        </Button >


                        {/* Divider */}
                        <div className="mx-2 lg:mx-5 h-6 w-px bg-gray-200" />

                        {/* Links */}
                        <NavLinks />
                    </div>
                </nav>
            </div>
        </div>
    )
}

export default HeaderNav