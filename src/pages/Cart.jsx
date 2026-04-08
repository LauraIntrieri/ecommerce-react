import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function Cart() {

  const { cart, addItem, decreaseItem, removeItem, clearCart } = useContext(CartContext)

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">🛒 Carrito</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">El carrito está vacío</p>
      ) : (
        <>
          <div className="space-y-4">

            {cart.map(item => (
              <div 
                key={item.id}
                className="flex items-center justify-between border p-4 rounded-lg shadow-sm"
              >

                <div className="flex items-center gap-4">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="h-16"
                  />

                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="text-green-600 font-bold">${item.price}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">

                  <button 
                    onClick={() => decreaseItem(item.id)}
                    className="px-2 py-1 border rounded hover:bg-gray-100"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button 
                    onClick={() => addItem(item, 1)}
                    className="px-2 py-1 border rounded hover:bg-gray-100"
                  >
                    +
                  </button>

                </div>

                <button 
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:underline"
                >
                  Eliminar
                </button>

              </div>
            ))}

          </div>

          <div className="mt-6 flex justify-between items-center">

            <h3 className="text-xl font-bold">
              Total: ${total.toFixed(2)}
            </h3>
              <Link to="/checkout">
                <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                  Finalizar compra
                </button>
              </Link>
            <button 
              onClick={clearCart}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Vaciar carrito
            </button>

          </div>
        </>
      )}

    </div>
  )
}

export default Cart

