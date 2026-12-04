import React from "react";
import Button from "../../../Ui/Btn";
import { PackageCheck, Scroll } from "lucide-react";
import { formatPrice } from "../../../../lib/helper/price";
import SectionTitle from "../../../Common/SectionTitle";

const Checkout = () => {
    return (
        <div className="box-style col-span-3 space-y-4 sticky top-4 max-h-max">

            <SectionTitle text={"صورتحساب"} icon={<Scroll />} />
            <div className="p-5 mt-5 border *:flex-between *:grow rounded-lg box-style space-y-4">
                <div>
                    <p className="font-bold text-slate-600 text-sm">قیمت محصولات</p>
                    <p className="font-medium flex-ic gap-1 text-sm ">
                        {formatPrice(15_000_000)}
                        <span className="text-sm">تومان</span>
                    </p>
                </div>
                <div>
                    <p className="font-bold  text-xs text-blue-500!">
                        مالیات برافزوده {"(9%)"}
                    </p>
                    <p className="font-medium flex-ic gap-1 text-xs text-blue-500! ">
                        {formatPrice(297_500)}
                        <span className="text-sm">تومان</span>
                    </p>
                </div>
                <div className="w-full h-px border border-slate-100" />
                <div className="text-slate-800!">
                    <p className="font-bold  text-sm">مجموع قیمت کالاها (۱۱ کالا)</p>
                    <p className="flex-ic gap-1 text-lg font-black! ">
                        <strong>{formatPrice(15_297_500)}</strong>
                        <span className="text-sm ">تومان</span>
                    </p>
                </div>
                <div>
                    <Button
                        size="xl"
                        variant="dark"
                        className={"w-full py-7"}
                        icon={<PackageCheck />}
                    >
                        تکمیل شفارش
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
