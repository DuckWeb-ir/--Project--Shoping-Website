import Price from '../../../../../../../Ui/Price'
import CartCounter from './CartCounter'

function CartItem({ product }) {
    return (
        <div className="flex gap-3 items-center py-4 first:pt-0">
            <div className="flex size-27 items-center justify-center pb-4 shrink-0">
                <img
                    src={product.image}
                    alt={product.title}
                    className="size-full object-contain"
                />
            </div>
            <div className="flex flex-col gap-3 w-full">
                <h1 className='text-sm font-bold line-clamp-2 h-10'>{product.title}</h1>
                <div className="flex items-center justify-between">
                    <CartCounter />
                    <Price
                        price={product.price}
                        oldPrice={product.oldPrice}
                        discount={product.discount}

                        size="sm"
                    />
                </div>
            </div>
        </div>
    )
}

export default CartItem