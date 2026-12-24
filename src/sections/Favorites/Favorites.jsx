import { Link } from "react-router-dom"
import "./Favorites.css"
import Container from "../../components/Container/Container"
import Button from "../../components/Button/Button"
import Ticker from "../../components/Ticker/Ticker"
import { favoritas } from "../../data/favoritas"
import { useCarrito } from "../../context/useCarrito"
import { formatearPrecio } from "../../utils/moneda"

const Favorites = () => {
  const { agregar } = useCarrito()

  return (
    <section className="favoritas" id="favorites">
      <Container>
        <h2 className="visualmente-oculto">Favoritas</h2>
        <div className="favoritas__grilla">
          {favoritas.map((pieza, indice) => (
            <article className="favoritas__pieza" key={pieza.id}>
              <div className="favoritas__marco">
                <img
                  src={pieza.imagen}
                  alt={pieza.nombre}
                  className={`favoritas__imagen favoritas__imagen--${pieza.formato}`}
                />
                {indice === 0 && (
                  <div aria-hidden="true">
                    <Ticker
                      mensajes={["Favoritas"]}
                      className="favoritas__cinta"
                    />
                  </div>
                )}
              </div>
              <h3 className="favoritas__nombre">
                <Link
                  to={`/collections/${pieza.coleccionId}`}
                  className="favoritas__enlace"
                >
                  {pieza.nombre}
                </Link>
              </h3>
              <div className="favoritas__compra">
                <p className="favoritas__precio">
                  {formatearPrecio(pieza.precio)}
                </p>
                <Button variant="outline" onClick={() => agregar(pieza.id)}>
                  Añadir
                  <span className="visualmente-oculto">
                    {" "}
                    {pieza.nombre} al carrito
                  </span>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Favorites
