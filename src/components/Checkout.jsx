import { useState, useContext } from "react"
import { CartContext } from "../context/CartContext"

function Checkout() {

  const { clearCart } = useContext(CartContext)

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  })

  const [orderDone, setOrderDone] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setOrderDone(true)
    clearCart()
  }

  if (orderDone) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold text-green-600">
          ✅ Compra realizada con éxito
        </h2>
      </div>
    )
  }

  return (
    <div className="p-6 flex justify-center">

      <form 
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md space-y-4"
      >

        <h2 className="text-xl font-bold">Finalizar compra</h2>

        <input
          type="text"
          name="name"
          placeholder="Nombre"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Teléfono"
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <button 
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Comprar
        </button>

      </form>

    </div>
  )
}

export default Checkout