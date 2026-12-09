import React from 'react'
import { TruckElectric, Award, ShieldCheck, Lock, Headset } from "lucide-react";
import BenefitItem from './Fragments/BenefitItem';

const features = [
    {
        icon: Headset,
        title: "پشتیبانی تخصصی",
        description: "پاسخگویی 24 ساعته"
    },
    {
        icon: TruckElectric,
        title: "ارسال سریع",
        description: "ارسال سریع به سراسر ایران"
    },
    {
        icon: Award,
        title: "اصالت کالا",
        description: "ضمانت اصالت و کیفیت"
    },
    {
        icon: Lock,
        title: "پرداخت امن",
        description: "درگاه پرداخت مطمئن"
    },
    {
        icon: ShieldCheck,
        title: "گارانتی معتبر",
        description: "18 ماه گارانتی معتبر"
    },
];
function BenefitsBar() {


    return (
        <div className='hidden lg:flex items-center gap-1.5 w-full bg-white rounded-2xl h-25 divide-x divide-primary-300 shadow-card-md '>
            {features.map((feature) => {
                // const Icon = feature.icon;

                return (
                    <>
                        <BenefitItem {...feature} />

                    </>
                )

            }
            )}

        </div>
    )
}

export default BenefitsBar