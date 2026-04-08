import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function CartWidget() {

  const { getTotalQuantity } = useContext(CartContext)

  const total = getTotalQuantity()

  return (
    <Link to="/cart" className="relative">

      <span className="text-2xl hover:scale-110 transition-transform duration-200">
        🛒
      </span>

      {total > 0 && (
        <span className="
          absolute -top-2 -right-2
          bg-red-500 text-white text-xs px-2 rounded-full
          animate-bounce
        ">
          {total}
        </span>
      )}

    </Link>
  )
}

export default CartWidget


