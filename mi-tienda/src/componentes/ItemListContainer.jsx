import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductos } from '../data/productos'
import ItemList from './ItemList'

function ItemListContainer({ mensaje }) {
  const [productos, setProductos] = useState([])
  const { categoriaId } = useParams()

  useEffect(() => {
    getProductos().then(res => {
      if (categoriaId) {
        setProductos(res.filter(prod => prod.categoria === categoriaId))
      } else {
        setProductos(res)
      }
    })
  }, [categoriaId])

  return (
    <section style={{ padding: '2rem' }}>
      {mensaje && <h2>{mensaje}</h2>}
      <ItemList productos={productos} />
    </section>
  )
}

export default ItemListContainer
