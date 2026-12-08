import { HeartCrack } from 'lucide-react'

function CartEmpty() {
    return (
        <div className="flex  items-center justify-center gap-4 py-8 text-gray-500">
            <HeartCrack />
            <p className="text-md  text-center">سبد خرید شما خالی است </p>
        </div>
    )
}

export default CartEmpty