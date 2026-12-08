import { ShoppingCartIcon } from 'lucide-react'

function CartHeader({ items }) {
    return (
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-secondary-200">
            <div className="flex items-center gap-2 text-gray-800">
                <ShoppingCartIcon strokeWidth={2.5} />
                <h1 className="text-lg font-bold ">سبد خرید شما</h1>
            </div>
            <p className="text-sm text-secondary-500"> {items.length} مورد </p>
        </div>
    )
}

export default CartHeader