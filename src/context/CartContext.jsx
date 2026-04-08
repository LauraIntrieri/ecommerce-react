import { createContext, useState, useEffect } from "react"

export const CartContext = createContext()

function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart")
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const addItem = (item, quantity) => {

    const existingItem = cart.find(prod => prod.id === item.id)

    if (existingItem) {
      const updatedCart = cart.map(prod =>
        prod.id === item.id
          ? { ...prod, quantity: prod.quantity + quantity }
          : prod
      )

      setCart(updatedCart)

    } else {
      const newItem = { ...item, quantity }
      setCart([...cart, newItem])
    }
  }

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const decreaseItem = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0)

    setCart(updatedCart)
  }

  const clearCart = () => {
    setCart([])
  }

  const getTotalQuantity = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <CartContext.Provider value={{
      cart,
      addItem,
      removeItem,
      decreaseItem,
      clearCart,
      getTotalQuantity
    }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
