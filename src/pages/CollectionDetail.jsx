import { Link, useParams } from "react-router-dom"
import { useState } from "react"
import "./CollectionDetail.css"
import Container from "../components/Container/Container"
import ProductCard from "../components/ProductCard/ProductCard"
import { colecciones } from "../data/colecciones"
import { productos } from "../data/productos"
import { useCarrito } from "../context/useCarrito"
import { ordenarProductos } from "../utils/ordenarProductos"
import NotFound from "./NotFound"

// Lo que muestra /collections, sin elegir una colección.
const tienda = {
  titulo: "Tienda",
  descripcion:
    "Todas nuestras joyas en oro 18k, baño de oro y plata de ley, hechas a mano en Lima.",
  piezas: `${productos.length} piezas`,
}

const filtros = [
  { texto: "Todo", destino: "/collections" },
  ...colecciones.map(({ id, titulo }) => ({
    id,
    texto: titulo,
    destino: `/collections/${id}`,
  })),
]

const CollectionDetail = () => {
  const { coleccionId } = useParams()
  const { agregar } = useCarrito()
  const [orden, setOrden] = useState("precio-asc")

  const id = coleccionId === undefined ? undefined : Number(coleccionId)
  const coleccion =
    id === undefined
      ? tienda
      : colecciones.find((coleccion) => coleccion.id === id)

  if (!coleccion) {
    return <NotFound />
  }

  const piezas = ordenarProductos(
    id === undefined
      ? productos
      : productos.filter((producto) => producto.coleccionId === id),
    orden,
  )

  return (
    <section className="coleccion">
      <header className="coleccion__pestana">
        <h1 className="coleccion__titulo">{coleccion.titulo}</h1>
      </header>
      <div className="coleccion__cuerpo">
        <Container>
          <p className="coleccion__descripcion">{coleccion.descripcion}</p>
          <div className="coleccion__barra">
            <nav className="coleccion__filtros" aria-label="Colecciones">
              {filtros.map((filtro) => (
                <Link
                  key={filtro.destino}
                  to={filtro.destino}
                  className="coleccion__filtro"
                  aria-current={filtro.id === id ? "page" : undefined}
                >
                  {filtro.texto}
                </Link>
              ))}
            </nav>
            <label className="coleccion__orden">
              Ordenar por
              <select
                className="coleccion__orden-select"
                value={orden}
                onChange={(evento) => setOrden(evento.target.value)}
              >
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="nombre-asc">Nombre: A-Z</option>
              </select>
            </label>
          </div>
          <h2 className="visualmente-oculto">Piezas</h2>
          <p className="coleccion__conteo">{coleccion.piezas}</p>
          <div className="coleccion__grilla">
            {piezas.map((producto) => (
              <ProductCard
                key={producto.id}
                imagen={producto.imagen}
                nombre={producto.nombre}
                material={producto.material}
                precio={producto.precio}
                onAgregar={() => agregar(producto.id)}
              />
            ))}
          </div>
        </Container>
      </div>
    </section>
  )
}

export default CollectionDetail
