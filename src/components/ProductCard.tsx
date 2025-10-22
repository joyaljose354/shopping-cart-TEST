import React from "react";
import type { Product } from "../types";


type ProductCardProps = {
    product: Product
    quantity: number
    handleAddToCart: (product: Product) => void
    handleQuantityChange: (productId: number, quantity: number) => void
}

export function ProductCard(props: ProductCardProps): React.ReactElement {
    const {
        product,
        quantity,
        handleAddToCart,
        handleQuantityChange
    } = props

    function handleQuantityInput(val: string) {
        const value = parseInt(val || '1', 10)
        handleQuantityChange(product.id, Number.isNaN(value) ? 1 : value)
    }

    return (
        <div className="card">
            <div className="card-header">
                <h3 className="card-title">{product.name}</h3>
                <div className="price">{product.price}</div>
            </div>
            <div className="crt-itm-qty">
                <button onClick={() => handleQuantityChange(product.id, quantity - 1)}>
                    -
                </button>
                <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => handleQuantityInput(e.target.value)}
                />
                <button onClick={() => handleQuantityChange(product.id, quantity + 1)}>
                    +
                </button>
            </div>
            <button className="add" onClick={() => handleAddToCart(product)}>
                Add to Cart
            </button>
        </div>
    )
}