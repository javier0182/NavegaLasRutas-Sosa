import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProductoPorId } from '../data/productos'
import ItemDetail from './ItemDetail'

function ItemDetailContainer() {
  const { idProducto } = useParams()
  const [producto, setProducto] = useState(null)

  useEffect(() => {
    getProductoPorId(idProducto).then(res => setProducto(res))
  }, [idProducto])

  return (
    <section style={{ padding: '2rem' }}>
      {producto ? <ItemDetail producto={producto} /> : <p>Cargando...</p>}
    </section>
  )
}

export default ItemDetailContainer
