import { PackageCheck } from 'lucide-react'
import Button from '../../../../../../../Ui/Btn'
import Price from '../../../../../../../Ui/Price'
import products from '../../../../../../../../lib/products'

function CartFooter() {
    return (
        <div className="flex items-center justify-between pt-4  border-t border-secondary-200 h-18">

            <Button
                icon={<PackageCheck />}
                size='xl'
                variant='dark'
                className="h-full px-8"
            >
                ثبت سفارش
            </Button>

            <Price
                price={products[0].price}
                oldPrice={products[0].oldPrice}
                discount={products[0].discount}

                size="md" />
        </div>
    )
}

export default CartFooter