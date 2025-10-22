export interface Product {
    id: number
    name: string
    price: number
}

export interface CartItem {
    product: Product,
    quantity: number
}

//mapping product id with quantity
export interface ProductQuantities {
    [productId: number]: number
}

//maping product id with cart Item
export interface Cart {
    [productId: number]: CartItem
}