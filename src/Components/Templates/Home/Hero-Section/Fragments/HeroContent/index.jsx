import React from 'react'
import Button from '../../../../../Ui/Btn'
import { BadgeCheck, Box, ChevronLeft, ThumbsUp } from 'lucide-react'
import HeroBenefitItem from './Fragments/HeroBenefitsItem';

function HeroContent() {
    const benefits = [
        {
            id: 1,
            icon: ThumbsUp,
            value: "۹۸٪+",
            title: "رضایت مشتری",
        },
        {
            id: 2,
            icon: BadgeCheck,
            value: "۵۰+",
            title: "برند معتبر",
        },
        {
            id: 3,
            icon: Box,
            value: "۲۰۰۰+",
            title: "محصول",
        },
    ];

    return (
        <div className="flex h-full items-center justify-center px-5 py-8 text-white sm:px-10 md:px-6 md:py-0 lg:px-10 2xl:px-8">
            <div className="flex w-full max-w-120 flex-col items-center gap-4 text-center md:items-start md:gap-2 md:text-start lg:gap-4 xl:gap-5 md:pointer-events-auto">
                {/* tag */}
                <p className="relative flex items-center gap-1.5 text-xs before:mr-2 before:block before:h-1 before:w-5 before:rounded-full before:bg-primary-500 md:text-[11px] lg:text-sm">
                    مرجع تخصصی محصولات دیجیتال
                </p>

                {/* title */}
                <h1 className="flex flex-col text-2xl font-extrabold leading-snug md:text-2xl lg:text-4xl xl:text-5xl xl:leading-15">
                    <span>آینده تکنولوژی را</span>
                    <span>
                        <span>همین امروز </span>
                        <span className='text-primary-500 text-shadow-2xs text-shadow-amber-50'> تجربه کنید</span>
                    </span>
                </h1>

                {/* description */}
                <p className="flex flex-col gap-1 text-xs md:text-[11px] lg:gap-2 lg:text-sm xl:text-base">
                    <span>جدیدترین محصولات دیجیتال و گجت‌های هوشمند</span>
                    <span>برای کسانی که همیشه یک قدم جلوترند</span>
                </p>

                <div className="flex w-full max-w-90 flex-col gap-6 md:gap-3 lg:gap-6 xl:gap-10">
                    {/* buttons */}
                    <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                        <Button icon={<ChevronLeft />} iconPosition='left' iconHover='translate' variant='dark' size='responsive'>جدیدترین‌ها</Button>
                        <Button icon={<ChevronLeft />} iconPosition='left' iconHover='translate' variant='primary' size='responsive'>مشاهده محصولات</Button>
                    </div>

                    {/* benefits */}
                    <div className="flex items-center justify-around gap-0.5">
                        {benefits.map((item) => (
                            <HeroBenefitItem
                                key={item.id}
                                icon={item.icon}
                                value={item.value}
                                title={item.title}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroContent