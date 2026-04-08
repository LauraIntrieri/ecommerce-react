import { useEffect, useState } from "react"
import ItemList from "./ItemList"

function ItemListContainer() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <div>
      {products.length === 0 ? (
        <p>Cargando...</p>
      ) : (
        <ItemList products={products} />
      )}

    </div>
  )
}

export default ItemListContainer




