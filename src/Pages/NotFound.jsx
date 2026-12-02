import React from 'react'
import ErrorPageLayout from '../Components/Layouts/ErrorPageLayout'
import Button from '../Components/Ui/‌Btn'
import { CornerUpRight, Home } from 'lucide-react'
import { useNavigate } from 'react-router';

function NotFound() {

    const navigate = useNavigate();


    return (
        <ErrorPageLayout
            title=" صفحه مورد نظر "
            highlight="پیدا نشد !"
            description="صفحه‌ای که به دنبال آن هستید وجود ندارد یا ممکن است حذف شده باشد، آدرس آن تغییر کرده باشد یا لینک را اشتباه وارد کرده باشید."
            imgSrc="assets/static/Error/404.png"
        >
            <Button
                to="/"
                variant="dark"
                icon={<Home />}
                size="responsive"
            >
                بازگشت به صفحه اصلی

            </Button>
            <Button
                onClick={() => navigate(-1)}
                variant="outline"
                icon={<CornerUpRight />}
                size="responsive"

            >
                بازگشت
            </Button>
        </ErrorPageLayout>
    )
}

export default NotFound