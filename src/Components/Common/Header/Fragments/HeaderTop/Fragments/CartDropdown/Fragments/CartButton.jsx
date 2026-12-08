import { ShoppingCart } from 'lucide-react'
import Button from '../../../../../../../Ui/Btn'

function CartButton({ items }) {
    return (
        <Button icon={<ShoppingCart />} variant="outline" className="relative">
            <span className="absolute -right-1.5 -top-1.5 flex size-4.5 items-center justify-center rounded-full bg-primary-500 text-[10px] font-bold text-white leading-none pt-0.5">
                {items.length}
            </span>
        </Button>
    )
}

export default CartButton