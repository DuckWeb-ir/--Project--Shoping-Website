import React, { useState } from "react";
import Title from "./Elements/Title";
import Variants from "./Elements/Variants";
import Entity from "./Elements/Entity";
import img from "../../../../../../../public/assets/static/ProductGalleryImage/2.webp"
import { Minus, Palette, Plus, ShieldCheck, ShoppingBag } from "lucide-react";
import { formatPrice } from "../../../../../../lib/helper/price";

const CartProduct = () => {
    const [count, setCount] = useState(1);

    return (
        // card
        <div className="flex flex-col md:flex-row gap-4 lg:gap-5 box-style p-4 sm:p-6 lg:p-8">
            {/* image */}
            <div className="w-full max-w-72 mx-auto aspect-square md:mx-0 md:max-w-none md:aspect-auto md:size-40 lg:size-52 xl:size-60 shrink-0 rounded-xl overflow-hidden">
                <img src={img} alt="" className="size-full object-cover" />
            </div>
            {/* detail */}
            <div className="flex-1 min-w-0 md:max-w-120 md:py-3 xl:py-6 space-y-3">
                <h1 className="font-bold text-base lg:text-lg line-clamp-3">
                    گوشی موبایل سامسونگ Galaxy S25 Ultra 5G ظرفیت ۲۵۶ گیگابایت رم ۱۲ گیگابایت - ویتنام
                </h1>

                <div className="space-y-3 md:pr-3 text-sm lg:text-base">
                    {/* seller */}
                    <div className="flex items-center gap-2">
                        <div className="flex flex-center bg-primary-50 size-8 lg:size-9 rounded-2xl">
                            <ShoppingBag className="text-primary-600" size={18} />
                        </div>
                        <span>تکنولند</span>
                    </div>

                    {/* guarantee */}
                    <div className="flex items-center gap-2">
                        <div className="flex flex-center bg-primary-50 size-8 lg:size-9 rounded-2xl">
                            <ShieldCheck className="text-primary-600" size={18} />
                        </div>
                        <span>۱۸ ماه گارانتی شرکتی</span>
                    </div>

                    {/* color */}
                    <div className="flex items-center gap-2">
                        <div className="flex flex-center bg-primary-50 size-8 lg:size-9 rounded-2xl">
                            <Palette className="text-primary-600" size={18} />
                        </div>
                        <span>رنگ : </span>
                        <span className="bg-black size-3.5 rounded-sm"></span>
                        <span>مشکی</span>
                    </div>
                </div>
            </div>

            {/* price and quantity */}
            <div className="flex flex-row md:flex-col items-center md:items-stretch justify-between gap-4 pt-4 md:pt-0 border-t border-secondary-100 md:border-t-0 md:py-3 xl:py-6">
                {/* price */}
                <div className="space-y-2 lg:space-y-3">
                    <div className="flex items-center justify-between gap-2 lg:gap-3">
                        <span className="text-xs lg:text-sm text-gray-400 line-through decoration-gray-400">
                            ۹۶,۰۰۰,۰۰۰ تومان
                        </span>
                        <span className="rounded-lg bg-red-50 px-2 py-1 lg:px-3 lg:py-1.5 text-xs font-bold text-red-600">
                            ۲٪ تخفیف
                        </span>
                    </div>

                    <div className="flex items-baseline justify-end gap-2">
                        <strong className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-gray-900">
                            ۸۶,۵۰۰,۰۰۰
                        </strong>
                        <span className="text-xs lg:text-sm font-medium text-gray-500">
                            تومان
                        </span>
                    </div>
                </div>

                {/* quantity */}
                <div className="flex flex-col items-start gap-2">
                    <span className="hidden md:block text-sm font-medium text-gray-500">
                        تعداد محصول :
                    </span>

                    <div className="flex items-center justify-between w-36 lg:w-45 box-style p-1 lg:p-1.5">
                        {/* increase */}
                        <button
                            type="button"
                            onClick={() => setCount((prev) => prev + 1)}
                            aria-label="Increase quantity"
                            className="flex size-10 lg:size-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
                        >
                            <Plus size={18} />
                        </button>

                        {/* count */}
                        <span
                            className="min-w-8 text-center text-base lg:text-lg font-bold tabular-nums text-gray-900"
                            aria-live="polite"
                        >
                            {formatPrice(count)}
                        </span>

                        {/* decrease */}
                        <button
                            type="button"
                            onClick={() => setCount((prev) => Math.max(1, prev - 1))}
                            disabled={count <= 1}
                            aria-label="Decrease quantity"
                            className="flex size-10 lg:size-12 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-gray-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Minus size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartProduct;