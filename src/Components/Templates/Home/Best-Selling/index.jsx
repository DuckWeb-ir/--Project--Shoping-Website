import React from "react";
import SectionTitle from "../../../Common/SectionTitle";
import products from '../../../../lib/products'


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import { Watch } from "lucide-react";
import Slider from "../../../Common/Cards/Slider";
import ProductCart from "../../../Common/Cards/ProductCard";


const BestSelling = () => {

    return (

        <section className="">

            <SectionTitle text="پرفروش‌ترین ها" btn={'مشاهده همه ساعت ها'} icon={<Watch />} />

             <Slider >
                {products.map((product) => (
                    <ProductCart
                        key={product.id}
                        product={product}
                    />
                ))}
            </Slider>


        </section >
    );
};

export default BestSelling;
