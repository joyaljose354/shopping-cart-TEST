import React from "react";
import type { Cart, CartItem } from "../types";
import { ProgressBar } from "./ProgressBar";
import { FREE_GIFT } from "../contants";

type CartProps = {
    cart: Cart
    subTotal: number
    threshold: number
    onUpdateQuantity: (productId: number, quantity: number) => void
    onRemoveItem: (productId: number) => void
}

export function Cart(props: CartProps): React.ReactElement {

    const {
        cart,
        subTotal,
        threshold,
        onUpdateQuantity,
        onRemoveItem
    } = props

    const cartItems: CartItem[] = Object.values(cart)

    function handleQuantityChange(productId: number, quantity: number) {
        onUpdateQuantity(productId, quantity)
    }

    function handleQuantityInput(productId: number, val: string) {
        const value = parseInt(val || '1', 10)
        onUpdateQuantity(productId, value)
    }

    return (
        <section className="cart">
            <div>
                <h2>Cart Summary</h2>
                <ProgressBar subTotal={subTotal} threshold={threshold} />
            </div>

            <h2>Cart Items</h2>
            {cartItems.length === 0 ? (
                <div>Your cart is empty</div>
            ) : (
                <div className="cart-items">
                    {cartItems.map(({ product, quantity }) => (
                        <div className="cart-item" key={product.id}>
                            <div className="crt-itm-name">{product.name}</div>
                            <div className="crt-itm-price">{product.price}</div>
                            {product.id === FREE_GIFT.id ? (
                                <div className="gift-chip"> Free gift</div>
                            ) : (
                                <div className="crt-itm-qty">
                                    <button onClick={() => handleQuantityChange(product.id, quantity - 1)}>
                                        -
                                    </button>
                                    <input
                                        type="number"
                                        min={1}
                                        value={quantity}
                                        onChange={(e) => handleQuantityInput(product.id, e.target.value)}
                                    />
                                    <button onClick={() => handleQuantityChange(product.id, quantity + 1)}>
                                        +
                                    </button>
                                </div>
                            )}
                            <button onClick={() => onRemoveItem(product.id)}>
                                Remove Item
                            </button>
                        </div>
                    ))
                    }
                </div >
            )}
        </section >
    )
}