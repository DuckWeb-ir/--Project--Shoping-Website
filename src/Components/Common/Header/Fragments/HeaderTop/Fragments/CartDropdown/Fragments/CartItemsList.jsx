import products from '../../../../../../../../lib/products'
import CartItem from './CartItem'

function CartItemsList() {
    return (
        <div className=" flex flex-col gap-4 max-h-100 overflow-y-auto divide-y divide-secondary-200 cart-scroll scrollbar-gutter-stable pl-2 overscroll-contain">
            {products.slice(0, 4).map((product) => (
                <CartItem key={product.id} product={product} />
            ))}
        </div>
    )
}

export default CartItemsList