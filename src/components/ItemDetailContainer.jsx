import { useEffect, useState, useContext } from "react"
import { useParams } from "react-router-dom"
import ItemCount from "./ItemCount"
import { CartContext } from "../context/CartContext"

function ItemDetailContainer() {

  const { id } = useParams()

  const { addItem } = useContext(CartContext)

  const [product, setProduct] = useState(null)
  const [added, setAdded] = useState(false)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setAdded(true)
  }

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [id])

  return (
  <div className="p-6 flex justify-center">

    {product ? (
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 bg-white p-6 rounded-xl shadow-md">

        {/* Imagen */}
        <div className="flex justify-center items-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="h-64 object-contain"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-between">

          <div>
            <h2 className="text-xl font-bold mb-2">
              {product.title}
            </h2>

            <p className="text-gray-500 text-sm mb-4">
              {product.category}
            </p>

            <p className="text-gray-700 mb-4">
              {product.description}
            </p>

            <p className="text-2xl font-bold text-green-600 mb-4">
              ${product.price}
            </p>
          </div>

          {/* Acciones */}
          {added ? (
            <p className="text-green-600 font-semibold">
              ✅ Producto agregado al carrito
            </p>
          ) : (
            <ItemCount
              stock={10}
              initial={1}
              onAdd={handleAdd}
            />
          )}

        </div>

      </div>
    ) : (
      <p>Cargando detalle...</p>
    )}

  </div>
)

}

export default ItemDetailContainer

