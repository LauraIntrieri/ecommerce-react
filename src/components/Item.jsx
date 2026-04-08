import { Link } from "react-router-dom"
import { useContext } from "react"
import { useState } from "react"
import { CartContext } from "../context/CartContext"

function Item({ product }) {

  const { addItem } = useContext(CartContext)
  const [showToast, setShowToast] = useState(false)

  return (
    <div className="border rounded-xl p-4 bg-white
          shadow-md hover:shadow-xl
          transition-all duration-300
          transform hover:-translate-y-1 hover:scale-105">
      <img 
        src={product.image} 
        alt={product.title} 
        className="h-32 mx-auto object-contain"
      />

      <h3 className="text-sm font-semibold mt-2 line-clamp-2">
        {product.title}
      </h3>

      <p className="text-lg font-bold text-green-600 mt-2">
        ${product.price}
      </p>

      <div className="flex gap-2 mt-3">

        {showToast && (
            <div className="
              fixed bottom-5 right-5
              bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg
            ">
              ✅ Producto agregado
            </div>
          )}

          <button 
                onClick={() => {
                  addItem(product, 1)
                  setShowToast(true)

                  setTimeout(() => {
                    setShowToast(false)
                  }, 2000)
                }}
                className="
                  flex-1 bg-blue-500 text-white py-1 rounded
                  hover:bg-blue-600
                  active:scale-95
                  transition-all duration-200">
                Agregar 🛒
          </button>

        <Link to={`/item/${product.id}`} className="flex-1">
          <button className="w-full border py-1 rounded
                  hover:bg-gray-100
                  active:scale-95
                  transition-all duration-200">
              Ver
          </button>
        </Link>

      </div>

    </div>
  )
}

export default Item


