import { productos } from "./productos.js"
import aretesNazca from "../assets/images/aqua-aretes-nazca.jpg"
import aretesCatacaos from "../assets/images/aqua-aretes-catacaos.jpg"

// Piezas de la portada, en orden. `imagen` reemplaza a la foto del catálogo.
const seleccion = [
  { productoId: 16, imagen: aretesNazca, formato: "horizontal" },
  { productoId: 21, formato: "vertical" },
  { productoId: 1, formato: "vertical" },
  { productoId: 15, imagen: aretesCatacaos, formato: "horizontal" },
]

export const favoritas = seleccion.map(({ productoId, imagen, formato }) => {
  const producto = productos.find(({ id }) => id === productoId)
  return { ...producto, imagen: imagen ?? producto.imagen, formato }
})
