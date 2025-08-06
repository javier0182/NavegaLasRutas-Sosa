import { Link } from 'react-router-dom'

function Item({ producto }) {
  return (
    <article style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem' }}>
      <h3>{producto.nombre}</h3>
      <img src={producto.imagen} alt={producto.nombre} style={{ width: '100%', height: 'auto' }} />
      <p>${producto.precio}</p>
      <Link to={`/producto/${producto.id}`}>Ver detalle</Link>
    </article>
  )
}

export default Item
