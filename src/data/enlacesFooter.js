import { colecciones } from "./colecciones.js"

export const enlacesFooter = [
  {
    titulo: "Tienda",
    enlaces: [
      { texto: "Todas las joyas", destino: "/collections" },
      ...colecciones.map(({ id, titulo }) => ({
        texto: titulo,
        destino: `/collections/${id}`,
      })),
    ],
  },
  {
    titulo: "Información",
    enlaces: [
      { texto: "Nuestra historia", destino: "/#craftsmanship" },
      { texto: "Carrito", destino: "/cart" },
    ],
  },
]
