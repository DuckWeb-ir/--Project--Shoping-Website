import React from 'react'
import SectionTitle from '../../../../Common/SectionTitle'
import Slider from '../../../../Common/Slider'
import products from '../../../../../lib/products'
import ProductCart from '../../../../Common/Cards/ProductCard'


function SimilarProducts() {
    return (
        <div className="">

            <SectionTitle text='محصولات مشابه' />

            <Slider>
                {products.map((product) => (
                    <div key={product.id} className="w-70 sm:w-75">
                        <ProductCart product={product} />
                    </div>
                ))}
            </Slider>

        </div>
    )
}

export default SimilarProducts