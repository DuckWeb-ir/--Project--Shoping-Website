import React from 'react'
import { ShoppingBag, ArrowRight, ShoppingCart } from 'lucide-react'
import { useNavigate } from 'react-router';
import ErrorPageLayout from '../../../Layouts/ErrorPageLayout';
import Button from '../../../Ui/‌Btn';

function EmptyCart() {

    const navigate = useNavigate();

    return (
        <ErrorPageLayout
            title="سبد خرید شما"
            highlight="خالی است!"
            description="هنوز محصولی به سبد خریدتان اضافه نکرده‌اید. از محصولات متنوع فروشگاه دیدن کنید و محصول مورد علاقه‌تان را به سبد خرید اضافه کنید."
            imgSrc="assets/static/Error/EmptyCart.png"
        >
            {/* Shopping Actions */}
            <Button
                to="/products"
                variant="dark"
                icon={<ShoppingBag />}
                size="responsive"
            >
                مشاهده محصولات
            </Button>

            <Button
                onClick={() => navigate(-1)}
                variant="outline"
                icon={<ArrowRight />}
                size="responsive"
            >
                بازگشت
            </Button>
        </ErrorPageLayout>
    )
}

export default EmptyCart