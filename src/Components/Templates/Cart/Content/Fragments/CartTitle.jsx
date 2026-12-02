import React from 'react'
import SectionTitle from '../../../../Common/SectionTitle'
import { ShoppingCart } from 'lucide-react'

const CartTitle = ({ productsLength = 0 }) => {
    return (

        <SectionTitle
            text="سبد خرید شما"
            icon={<ShoppingCart strokeWidth={2.5} />}

        >
            <p className='text-slate-600 '>
                {` ${productsLength.toLocaleString('fa-IR')} محصول `}
            </p>
        </SectionTitle>

    )
}

export default CartTitle