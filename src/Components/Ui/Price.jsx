import React from 'react'
import { Zap } from 'lucide-react'
import { formatPrice } from '../../utils/toPersianNumber'

const sizes = {
    md: {
        wrapper: 'gap-2 pt-2',
        badge: 'gap-1 rounded-xl px-1.5 py-2 text-base',
        icon: 'size-4.25',
        box: 'space-y-1',
        old: 'text-xs',
        price: 'text-lg',
        unit: 'text-xs',
    },
    lg: {
        wrapper: 'gap-3 pt-3',
        badge: 'gap-1 rounded-2xl px-2 py-3 text-xl',
        icon: 'size-5.5',
        box: 'space-y-1.5',
        old: 'text-sm',
        price: 'text-2xl',
        unit: 'text-sm',
    },
    // md on small screens, lg from the lg breakpoint
    responsive: {
        wrapper: 'gap-2 pt-2 lg:gap-3 lg:pt-3',
        badge: 'gap-1 rounded-xl px-1.5 py-2 text-base lg:gap-1 lg:rounded-2xl lg:px-2 lg:py-3 lg:text-xl',
        icon: 'size-4.25 lg:size-5.5',
        box: 'space-y-1 lg:space-y-1.5',
        old: 'text-xs lg:text-sm',
        price: 'text-lg lg:text-2xl',
        unit: 'text-xs lg:text-sm',
    },
}

function Price({ product, size = 'md' }) {
    const s = sizes[size] ?? sizes.md
    const hasDiscount = product.discount > 0 && product.oldPrice

    return (
        <div>
            {/* Price */}
            <div className={`flex items-end  ${s.wrapper} ${hasDiscount ? 'justify-between' : 'justify-end'}`}>
                {/* Discount */}
                {hasDiscount &&
                    <div className={`flex items-center border text-primary-600 ${s.badge}`}>
                        <span className="font-bold pt-1">
                            {product.discount}٪
                        </span>
                        <Zap className={s.icon} fill="currentColor" />
                    </div>
                }


                <div className={`text-left ${s.box}`}>
                    {hasDiscount &&
                        <div className="flex justify-end ">
                            <p className={`text-secondary-400 line-through ${s.old}`}>
                                {formatPrice(product.oldPrice)}
                            </p>
                            <span className={`mr-1 font-extrabold text-secondary-900 ${s.unit}`}>
                                تومان
                            </span>
                        </div>
                    }

                    <p className={`font-extrabold text-secondary-900 ${s.price}`}>
                        {formatPrice(product.price)}
                    </p>
                </div>
            </div>
        </div >
    )
}

export default Price