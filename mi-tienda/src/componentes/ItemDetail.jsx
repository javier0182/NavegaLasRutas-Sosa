function ItemDetail({ producto }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
      <h2>{producto.nombre}</h2>
      <img src={producto.imagen} alt={producto.nombre} style={{ width: '100%', maxWidth: '400px' }} />
      <p>{producto.descripcion}</p>
      <p><strong>${producto.precio}</strong></p>
      <button>Añadir al carrito</button>
    </div>
  )
}

export default ItemDetail
