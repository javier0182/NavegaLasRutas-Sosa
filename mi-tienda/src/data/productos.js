import MonsteraImg from '../imagenes/monstera.jpg'
import CactusImg from '../imagenes/cactus.jpg'
import FicusImg from '../imagenes/ficus.jpg'
import LavandaImg from '../imagenes/lavanda.jpg'

const productos = [
  {
    id: '1',
    nombre: 'Monstera deliciosa',
    categoria: 'interior',
    precio: 3500,
    descripcion: 'Planta tropical para interior.',
    imagen: 'monsteraImg',
  },
  {
    id: '2',
    nombre: 'Cactus mini',
    categoria: 'suculentas',
    precio: 1200,
    descripcion: 'Cactus pequeño, fácil de cuidar.',
    imagen: 'cactusImg'
  },
  {
    id: '3',
    nombre: 'Ficus benjamina',
    categoria: 'interior',
    precio: 4200,
    descripcion: 'Ficus ideal para ambientar espacios.',
    imagen: 'ficusImg'
  },
  {
    id: '4',
    nombre: 'Lavanda',
    categoria: 'exterior',
    precio: 2800,
    descripcion: 'Aroma relajante, ideal para exteriores.',
    imagen: 'lavandaImg'
  },
]

export const getProductos = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(productos)
    }, 500)
  })
}

export const getProductoPorId = (id) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(productos.find(prod => prod.id === id))
    }, 500)
  })
}
