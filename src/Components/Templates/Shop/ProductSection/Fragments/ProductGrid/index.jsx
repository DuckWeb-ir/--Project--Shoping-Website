import React from 'react'
import products from '../../../../../../lib/products'
import ProductCart from '../../../../../Common/Cards/ProductCard/MiniProductCart'

function ProductGrid() {


    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map(product => (
                <ProductCart
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    )
}

export default ProductGrid