import { Star } from "lucide-react";
import toPersianNumber from "../../../../utils/toPersianNumber";
import Price from "../../../Ui/Price";

function ProductCart({ product }) {
    return (
        <div className="group box-style overflow-hidden w-56 sm:w-65 lg:w-75 p-3 sm:p-4">
            {/* Product Image */}
            <div className="flex h-40 sm:h-48 lg:h-52 items-center justify-center overflow-hidden">
                <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Product Info */}
            <div className="mt-2 sm:mt-3 space-y-1">

                {/* English Title */}
                <p className="text-left text-xs sm:text-sm text-secondary-400 truncate">
                    {product.englishTitle}
                </p>

                {/* Persian Title */}
                <h3 className="bg-amber-300 min-h-12 sm:min-h-14 text-right text-xs sm:text-sm font-bold leading-6 sm:leading-7 text-secondary-800 line-clamp-2">
                    {product.title}
                </h3>

                {/* Rating & Colors */}
                <div className="flex items-center justify-between border-b border-secondary-100 pb-2 sm:pb-3">

                    {/* Colors */}
                    <div className="flex items-center gap-1">
                        {product.colors.map((color, index) => (
                            <span
                                key={index}
                                className="size-4 sm:size-5 rounded-full border border-secondary-200"
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 text-sm">
                        <span className="text-[10px] sm:text-xs text-secondary-400 pt-1">
                            ({toPersianNumber(product.reviews)})
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-primary-600 pt-1">
                            {toPersianNumber(product.rating)}
                        </span>
                        <Star size={12} fill="#2563eb" className="text-primary-600" />
                    </div>
                </div>

                {/* Price */}
                <Price
                    price={product.price}
                    oldPrice={product.oldPrice}
                    discount={product.discount}
                    size="responsive"
                />
            </div>
        </div>
    );
}

export default ProductCart;