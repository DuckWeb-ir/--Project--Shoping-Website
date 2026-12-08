import { Minus, Plus } from 'lucide-react'
import toPersianNumber from '../../utils/toPersianNumber'

const sizes = {
    sm: {
        wrapper: 'w-28 p-1',
        button: 'size-8 rounded-lg',
        icon: 'size-4',
        count: 'min-w-6 text-sm',
    },
    md: {
        wrapper: 'w-36 p-1',
        button: 'size-10 rounded-xl',
        icon: 'size-4.5',
        count: 'min-w-8 text-base',
    },
    lg: {
        wrapper: 'w-45 p-1.5',
        button: 'size-12 rounded-xl',
        icon: 'size-4.5',
        count: 'min-w-8 text-lg',
    },
    // md on small screens, lg from the lg breakpoint
    responsive: {
        wrapper: 'w-36 p-1 lg:w-45 lg:p-1.5',
        button: 'size-10 rounded-xl lg:size-12',
        icon: 'size-4.5',
        count: 'min-w-8 text-base lg:text-lg',
    },
}

function Counter({
    value,
    onChange,
    min = 1,
    max = Infinity,
    size = 'md',
    className = '',
}) {
    const s = sizes[size] ?? sizes.md

    return (
        <div className={`box-style flex items-center justify-between ${s.wrapper} ${className}`}>
            {/* increase */}
            <button
                type="button"
                onClick={() => onChange(value + 1)}
                disabled={value >= max}
                aria-label="افزایش تعداد"
                className={`flex items-center justify-center bg-blue-600 text-white shadow-sm transition
                    hover:bg-blue-700 active:scale-95
                    disabled:cursor-not-allowed disabled:opacity-40 ${s.button}`}
            >
                <Plus className={s.icon} />
            </button>

            {/* count */}
            <span
                className={`text-center font-bold tabular-nums text-gray-900 ${s.count}`}
                aria-live="polite"
            >
                {toPersianNumber(value)}
            </span>

            {/* decrease */}
            <button
                type="button"
                onClick={() => onChange(value - 1)}
                disabled={value <= min}
                aria-label="کاهش تعداد"
                className={`flex items-center justify-center bg-gray-100 text-gray-700 transition
                    hover:bg-gray-200 active:scale-95
                    disabled:cursor-not-allowed disabled:opacity-40 ${s.button}`}
            >
                <Minus className={s.icon} />
            </button>
        </div>
    )
}

export default Counter