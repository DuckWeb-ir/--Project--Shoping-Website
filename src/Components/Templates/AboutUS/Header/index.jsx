import React from 'react'

function Header() {
    return (
        <div className='flex flex-col-reverse lg:flex-row gap-10 justify-between items-center box-style bg-linear-to-br from-primary-50 via-white to-primary-100/60'>
            <div className=" max-w-200 lg:pr-10">
                <h1 className='text-5xl font-extrabold text-primary-700'>درباره تکنولند </h1>
                <p className='text-xl font-light text-primary-600 mt-1.5'>اعتماد شما سرمایه ماست </p>
                <p className='leading-7 mt-1.5'>تکنولند از سال ۱۳۹۵ با هدف ایجاد تجربه‌ای متفاوت در خرید محصولات دیجیتال فعالیت خود را آغاز کرده است. ما با ارائه مجموعه‌ای متنوع از کالاهای دیجیتال، قیمت‌های رقابتی و خدمات پشتیبانی حرفه‌ای، تلاش می‌کنیم مسیر انتخاب و خرید را برای شما ساده‌تر، سریع‌تر و مطمئن‌تر کنیم. اعتماد شما، بزرگ‌ترین سرمایه و انگیزه ما برای پیشرفت است.</p>
            </div>
            <div className="max-w-110 rounded-2xl overflow-hidden">
                <img src="assets\static\Hero\Section\AboutUsHero.png" alt="About Us" />
            </div>
        </div>
    )
}

export default Header