import CartButton from './Fragments/CartButton'
import CartHeader from './Fragments/CartHeader'
import CartEmpty from './Fragments/CartEmpty'
import CartItemsList from './Fragments/CartItemsList'
import CartFooter from './Fragments/CartFooter'

function CartDropdown({ items = [1] }) {
    return (
        <div className="group relative">
            {/* Cart Button */}
            <CartButton items={items} />
            {/* Dropdown Content */}
            <div className="invisible absolute left-0 top-12 z-50 w-120 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 box-style">

                {/* Cart Header */}
                <CartHeader items={items} />

                {items.length === 0 ? <CartEmpty /> : <CartItemsList />}

                {/* Cart Footer */}
                {items.length > 0 && <CartFooter />}

            </div>
        </div>
    )
}

export default CartDropdown