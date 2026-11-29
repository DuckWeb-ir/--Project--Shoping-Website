import React from 'react'
import SectionTitle from '../../../../Common/SectionTitle'
import Slider from '../../../../Common/Cards/Slider'
import products from '../../../../../lib/products'
import ProductCart from '../../../../Common/Cards/ProductCard'


function SimilarProducts() {
    return (
        <div className="">

            <SectionTitle text='محصولات مشابه' />

            <Slider>
                {products.map((product) =>  (        <ProductCart
                        key={product.id}
                        product={product}
                    />
                ))}
            </Slider>

        </div>
    )
}

export default SimilarProducts