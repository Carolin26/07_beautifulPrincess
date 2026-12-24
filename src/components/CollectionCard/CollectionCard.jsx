import "./CollectionCard.css"
import { Link } from "react-router-dom"

function CollectionCard({ imagen, titulo, piezas, forma, enlace }) {
  return (
    <Link to={enlace} className="tarjeta">
      <div
        className={`tarjeta__imagen-contenedor tarjeta__imagen-contenedor--${forma}`}
      >
        <img src={imagen} alt="" className="tarjeta__imagen" />
      </div>
      <h3 className="tarjeta__titulo">{titulo}</h3>
      <p className="tarjeta__piezas">{piezas}</p>
    </Link>
  )
}

export default CollectionCard
