import React from "react";
import type { Product, ProductQuantities } from "../types";
import { ProductCard } from "./ProductCard";


type ProductListProps = {
    products: Product[]
    productQuantities: ProductQuantities
    handleAddToCart: (product: Product) => void
    handleQuantityChange: (productId: number, quantity: number) => void
}
export function ProductList(props: ProductListProps): React.ReactElement {

    const {
        products,
        productQuantities,
        handleAddToCart,
        handleQuantityChange
    } = props
    return (
        <section className="products">
            <h2>Products</h2>
            <div className="list">
                {
                    products.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            quantity={productQuantities[product.id]}
                            handleAddToCart={handleAddToCart}
                            handleQuantityChange={handleQuantityChange}
                        />
                    ))
                }
            </div>
        </section>
    )
}