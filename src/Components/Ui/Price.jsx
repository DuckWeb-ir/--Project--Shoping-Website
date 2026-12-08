import { Zap } from 'lucide-react'
import { formatPrice } from '../../utils/toPersianNumber'

const sizes = {
    sm: {
        wrapper: 'gap-1.5 pt-0',
        badge: 'gap-0.5 rounded-lg px-1 py-1 text-xs',
        icon: 'size-3',
        box: 'space-y-0.5',
        old: 'text-[12px]',
        price: 'text-base',
        unit: 'text-[12px]',
    },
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
    responsiveLg: {
        wrapper: 'gap-2 pt-2 lg:gap-3 lg:pt-3',
        badge: 'gap-1 rounded-xl px-1.5 py-2 text-base lg:gap-1 lg:rounded-2xl lg:px-2 lg:py-3 lg:text-xl',
        icon: 'size-4.25 lg:size-5.5',
        box: 'space-y-1 lg:space-y-1.5',
        old: 'text-xs lg:text-sm',
        price: 'text-lg lg:text-2xl',
        unit: 'text-xs lg:text-sm',
    },
    // sm on small screens, md from the md breakpoint
    responsiveSm: {
        wrapper: 'gap-1.5 pt-0 md:gap-2 md:pt-2',
        badge: 'gap-0.5 rounded-lg px-1.5 py-1.5 text-sm md:gap-1 md:rounded-xl md:px-1.5 md:py-2 md:text-base',
        icon: 'size-3 md:size-4.25',
        box: 'space-y-0.5 md:space-y-1',
        old: 'text-[12px] md:text-xs',
        price: 'text-base md:text-lg',
        unit: 'text-[12px] md:text-xs',
    },
}

function Price({
    price,
    oldPrice,
    discount,
    size = 'md',
    showBadge = true,
    showUnit = false,
}) {
    const s = sizes[size] ?? sizes.md
    const hasDiscount = discount > 0 && oldPrice > 0

    return (
        <div className={`flex items-end ${s.wrapper} ${hasDiscount && showBadge ? 'justify-between' : 'justify-end'}`}>
            {/* Discount badge */}
            {hasDiscount && showBadge && (
                <div className={`flex items-center border text-primary-600 ${s.badge}`}>
                    <span className="pt-1 font-bold">{discount}٪</span>
                    <Zap className={s.icon} fill="currentColor" />
                </div>
            )}

            <div className={`text-left ${s.box}`}>
                {hasDiscount && (
                    <div className="flex justify-end">
                        <p className={`text-secondary-400 line-through ${s.old}`}>
                            {formatPrice(oldPrice)}
                        </p>
                        <span className={`mr-1 font-extrabold text-secondary-900 ${s.unit}`}>
                            تومان
                        </span>
                    </div>
                )}

                <p className={`font-extrabold text-secondary-900 ${s.price}`}>
                    {formatPrice(price)}
                    {showUnit && <span className={`mr-1 ${s.unit}`}>تومان</span>}
                </p>
            </div>
        </div>
    )
}

export default Price