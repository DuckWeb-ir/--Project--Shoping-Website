import React from 'react'
import ErrorPageLayout from '../Components/Layouts/ErrorPageLayout'
import Button from '../Components/Ui/‌Btn'
import { CornerUpRight, LogIn } from 'lucide-react'
import { useNavigate } from 'react-router';

function Forbidden() {
    const navigate = useNavigate();

    return (
        <ErrorPageLayout
            title="دسترسی شما"
            highlight="محدود شده   !"
            description="برای مشاهده‌ی این صفحه باید وارد حساب کاربری خود شوید یا دسترسی لازم را داشته باشید. اگر فکر می‌کنید این یک اشتباه است، با پشتیبانی تماس بگیرید."
            imgSrc="/assets/static/Error/403.png"
        >
            <Button
                to="/login"
                variant="dark"
                icon={<LogIn />}
                size="responsive"
            >
                ورود به حساب کاربری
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

export default Forbidden