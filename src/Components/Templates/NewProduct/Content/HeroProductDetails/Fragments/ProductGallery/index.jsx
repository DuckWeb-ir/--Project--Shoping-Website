import { useState } from "react";
import MainProductImage from "./Fragments/MainProductImage";
import Slider from "../../../../../../Common/Slider";

function ProductGallery() {
    const Images = [
        "https://dkstatics-public.digikala.com/digikala-products/f763c68074bc2007562135176a588d2324593b63_1779812739.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
        "https://dkstatics-public.digikala.com/digikala-products/8e70ccc2a4773f27e708c4693724f6626a956b13_1779812673.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
        "https://dkstatics-public.digikala.com/digikala-products/fad025ebabf063fa5f9ec7469bdc710898518718_1779812674.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
        "https://dkstatics-public.digikala.com/digikala-products/3c716f40289bc30da42dd06bdd6e75a23ca591e6_1779812674.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
        "https://dkstatics-public.digikala.com/digikala-products/b14632e97f2f13759881c8d1cd3942b9ac0549de_1779812674.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    ];

    const [activeImage, setActiveImage] = useState(Images[0]);

    return (
        <div>
            <MainProductImage image={activeImage} />

            <div className="pt-2">
                <Slider autoplay={false}>
                    {Images.map((img, index) => (
                        <div
                            key={index}
                            onClick={() => setActiveImage(img)}
                            className={`size-30 overflow-hidden rounded-xl cursor-pointer border-3 transition-all ${
                                activeImage === img
                                    ? "border-primary-400"
                                    : "border-transparent"
                            }`}
                        >
                            <img
                                src={img}
                                alt={`Product ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}

export default ProductGallery;