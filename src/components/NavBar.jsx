import { Link } from "react-router-dom"
import CartWidget from "./CartWidget"

function NavBar() {
  return (
        <nav className="
          sticky top-0 z-50
          bg-black/90 backdrop-blur-md
          shadow-md
        ">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">

            <Link to="/">
              <h1 className="text-white font-bold text-lg tracking-wide hover:opacity-80 transition">
                MiTienda
              </h1>
            </Link>

            <div className="flex gap-4 items-center text-white">

              <Link 
                to="/" 
                className="px-3 py-1 rounded hover:bg-white/10 transition font-medium"
              >
                Productos
              </Link>

              <Link 
                to="/cart" 
                className="px-3 py-1 rounded hover:bg-white/10 transition font-medium"
              >
                Carrito
              </Link>

              <CartWidget />

            </div>

          </div>
        </nav>


  )
}

export default NavBar