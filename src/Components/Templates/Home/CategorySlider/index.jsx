import React from "react";

import LaptopBlue from "../../../../../public/assets/static/CategorySlider/LaptopBlue.png";
import Laptop from "../../../../../public/assets/static/CategorySlider/Laptop.png";
import SmartWatch from "../../../../../public/assets/static/CategorySlider/SmartWatch.png";
import SmartWatchBlue from "../../../../../public/assets/static/CategorySlider/SmartWatchBlue.png";
import Phone from "../../../../../public/assets/static/CategorySlider/Phone.png";
import PhoneBlue from "../../../../../public/assets/static/CategorySlider/PhoneBlue.png";
import HeadPhone from "../../../../../public/assets/static/CategorySlider/HeadPhone.png";
import HeadPhoneBlue from "../../../../../public/assets/static/CategorySlider/HeadPhoneBlue.png";
import Console from "../../../../../public/assets/static/CategorySlider/Console.png";
import ConsoleBlue from "../../../../../public/assets/static/CategorySlider/ConsoleBlue.png";
import Monitor from "../../../../../public/assets/static/CategorySlider/Monitor.png";
import MonitorBlue from "../../../../../public/assets/static/CategorySlider/MonitorBlue.png";
import VR from "../../../../../public/assets/static/CategorySlider/VR.png";
import VRBlue from "../../../../../public/assets/static/CategorySlider/VRBlue.png";
import SectionTitle from "../../../Common/SectionTitle";
import { Boxes } from "lucide-react";

function CategorySlider() {
    const categorise = [
        {
            id: 1,
            title: "ساعت هوشمند",
            subtitle: "اپل واچ، گلکسی واچ و شیائومی",
            imgBlue: SmartWatchBlue,
            img: SmartWatch,
        },
        {
            id: 2,
            title: "لپ‌تاپ",
            subtitle: "گیمینگ، اداری، دانشجویی",
            imgBlue: LaptopBlue,
            img: Laptop,
        },
        {
            id: 3,
            title: "موبایل",
            subtitle: "اقتصادی، پرچمدار",
            imgBlue: PhoneBlue,
            img: Phone,
        },
        {
            id: 4,
            title: "هدفون",
            subtitle: "سیمی و بلوتوثی",
            imgBlue: HeadPhoneBlue,
            img: HeadPhone,
        },
        {
            id: 5,
            title: "کنسول بازی",
            subtitle: "گیمینگ، بلوتوثی و استودیویی",
            imgBlue: ConsoleBlue,
            img: Console,
        },
        {
            id: 6,
            title: "واقعیت مجازی",
            subtitle: "دانشجویی، گیمینگ، طراحی",
            imgBlue: VRBlue,
            img: VR,
        },
        {
            id: 7,
            title: "مانیتور",
            subtitle: " گیمینگ ، طراحی",
            imgBlue: MonitorBlue,
            img: Monitor,
        },
    ];

    return (
        <div>
            <SectionTitle text='دسته بندی ها ' btn=' همه دسته بندی ها ' icon={<Boxes />} />

            {/* wrapper */}
            <div className="mt-3.5  lg:mt-15 bg-white rounded-3xl shadow-card-md over">
                {/* scroll area */}
                <div className="category-scroll flex items-end gap-2.5 px-1.5 pt-20 pb-3 overflow-x-auto snap-x lg:overflow-visible lg:pt-1.5 lg:pb-1.5">                    {categorise.map((category) => (
                    // card
                    <div
                        key={category.id}
                        className="group relative shrink-0 snap-start w-36 h-28 sm:w-40 sm:h-32 lg:w-auto lg:flex-1 lg:min-w-34 rounded-2xl bg-secondary-100 cursor-pointer transition-transform duration-500 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-lg"
                    >
                        {/* images */}
                        <div className="absolute left-1/2 bottom-16 -translate-x-1/2">
                            <img
                                src={category.imgBlue}
                                alt={category.title}
                                className="max-w-28 max-h-24 sm:max-w-36 sm:max-h-28 xl:max-w-45 xl:max-h-32 transition-all duration-500 group-hover:opacity-0 group-hover:scale-110"
                            />
                            <img
                                src={category.img}
                                alt={category.title}
                                className="absolute inset-0 size-full object-contain opacity-0 scale-90 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
                            />
                        </div>

                        {/* text */}
                        <div className="absolute bottom-0 inset-x-0 h-16 flex flex-col items-center justify-center gap-1 px-2 text-center">
                            <div className="w-full truncate text-sm sm:text-base lg:text-lg font-bold">
                                {category.title}
                            </div>
                            <div className="text-[11px] sm:text-xs line-clamp-2">
                                {category.subtitle}
                            </div>
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </div>
    );
}

export default CategorySlider;