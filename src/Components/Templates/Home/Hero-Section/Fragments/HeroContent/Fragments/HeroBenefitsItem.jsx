import React from "react";

function HeroBenefitItem({ icon: Icon, value, title }) {
    return (
        <div className="flex flex-col items-center justify-center gap-0.5 xl:gap-1">
            <Icon
                strokeWidth={1.4}
                className="size-9 text-primary-500 md:size-7 lg:size-10 xl:size-12"
            />
            <h3 className="mt-1 text-base font-bold md:text-sm lg:text-base xl:mt-1.5 xl:text-lg">
                {value}
            </h3>
            <p className="text-center text-xs md:text-xs xl:text-sm">
                {title}
            </p>
        </div>
    );
}

export default HeroBenefitItem;