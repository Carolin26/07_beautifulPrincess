import "./Ticker.css"

const REPETICIONES = 8

// Texto en movimiento. Solo la primera copia se lee en lectores de pantalla.
function Ticker({ mensajes, className = "" }) {
  return (
    <div className={`cinta ${className}`}>
      <div className="cinta__pista">
        {Array.from({ length: REPETICIONES }, (_, indice) => (
          <span key={indice} aria-hidden={indice > 0}>
            {mensajes.map((mensaje) => (
              <span className="cinta__mensaje" key={mensaje}>
                {mensaje}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Ticker
