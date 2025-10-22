import { useEffect, useMemo, useState } from 'react'
import { ProductList } from './components/ProductList'
import { FREE_GIFT, PRODUCTS, THRESHOLD } from './contants'
import type { Cart, CartItem, Product, ProductQuantities } from './types'
import { Cart as CartComponent } from './components/Cart'

function getInitialProductQuantities() {
  const init: ProductQuantities = {}

  for (const product of PRODUCTS) {
    init[product.id] = 1
  }

  return init
}

function App() {

  const [productQuantities, setProdQuantities] = useState<ProductQuantities>(getInitialProductQuantities())
  const [cart, setCart] = useState<Cart>({})



  const subTotal = useMemo(() => {
    let total = 0
    const cartItems: CartItem[] = Object.values(cart)
    cartItems.forEach(({ product, quantity }) => {
      total += product.price * quantity
    })

    return total
  }, [cart])

  useEffect(() => {
    setCart((prev) => {
      const newCart = { ...prev }

      if (subTotal > THRESHOLD) {
        if (!newCart[FREE_GIFT.id]) {
          newCart[FREE_GIFT.id] = { product: FREE_GIFT, quantity: 1 }
        }
      } else {
        if (newCart[FREE_GIFT.id]) {
          delete newCart[FREE_GIFT.id]
        }
      }
      return newCart
    })
  }, [subTotal])

  function handleProductQuantityChange(prodId: number, quantity: number) {
    setProdQuantities(prev => ({
      ...prev,
      [prodId]: quantity
    }))
  }

  function handleAddToCart(product: Product) {
    const quantity = productQuantities[product.id] ?? 1

    setCart((prev) => {
      const existing = prev[product.id]  //if same product exists in the cart

      const nextQuantity = existing?.quantity ?? 0 + quantity //calculate the new quantity
      return {
        ...prev,
        [product.id]: { product, quantity: nextQuantity }
      }
    })
  }

  function onUpdateQuantity(productId: number, quantity: number) {
    setCart((prev) => {
      const newCart = { ...prev }
      const item = newCart[productId]
      if (!item) {
        return prev
      }

      const newQty = quantity
      if (newQty <= 0) {
        delete newCart[productId]
      } else {
        newCart[productId] = { ...item, quantity: newQty }
      }

      return newCart
    })
  }

  function handleRemoveFromCart(productId: number) {
    setCart((prev) => {
      const newCart = { ...prev }
      delete newCart[productId]

      return newCart
    })
  }

  return (
    <div className="container">
      <header>
        <h1>Store</h1>
      </header>
      <ProductList
        products={PRODUCTS}
        productQuantities={productQuantities}
        handleAddToCart={handleAddToCart}
        handleQuantityChange={handleProductQuantityChange}
      />
      <CartComponent
        cart={cart}
        subTotal={subTotal}
        threshold={THRESHOLD}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
      />
    </div>
  )
}

export default App
