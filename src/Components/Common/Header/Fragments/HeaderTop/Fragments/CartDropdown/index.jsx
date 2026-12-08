import { Link } from 'react-router'
import { ShoppingCart } from 'lucide-react'
import Button from '../../../../../../Ui/Btn'

function CartDropdown({ items = [] }) {
    return (
        <div className="group relative">
            <Button icon={<ShoppingCart />} variant="outline" className="relative">
                <span className="absolute -right-1.5 -top-1.5 flex size-4.5 items-center justify-center rounded-full bg-primary-500 text-[10px] font-bold text-white leading-none pt-0.5">
                    {items.length}
                </span>
            </Button>

            <div className="invisible absolute left-0 top-full z-50 w-72 rounded-xl border bg-white p-4 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
                {items.length === 0 ? (
                    <p className="text-sm text-gray-500">سبد خرید خالی است</p>
                ) : (
                    <>
                        {/* اینجا CartDropdownItem را map کن */}
                        <Link to="/cart" className="mt-3 block text-center text-sm text-primary-500">
                            مشاهده سبد خرید
                        </Link>
                    </>
                )}
            </div>
        </div>
    )
}

export default CartDropdown