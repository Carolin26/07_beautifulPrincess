import { useState } from "react"
import "./Newsletter.css"
import Container from "../../components/Container/Container"
import SectionHeading from "../../components/SectionHeading/SectionHeading"
import Button from "../../components/Button/Button"
import modelo from "../../assets/images/hero-1.jpg"

const Newsletter = () => {
  const [correo, setCorreo] = useState("")
  const [suscrito, setSuscrito] = useState(false)

  function manejarEnvio(evento) {
    evento.preventDefault()
    if (correo.trim()) {
      setSuscrito(true)
    }
  }

  return (
    <section className="newsletter">
      <Container>
        <div className="newsletter__grilla">
          <img
            src={modelo}
            alt="Modelo con dos cadenas de oro superpuestas y un aro de oro"
            className="newsletter__foto"
          />
          <div>
            <SectionHeading eyebrow="Círculo privado">
              Acceso anticipado, siempre
            </SectionHeading>
            <p className="newsletter__descripcion">
              Únete a nuestro círculo privado para acceso anticipado a nuevas
              colecciones, eventos exclusivos y las historias detrás de cada
              pieza.
            </p>
            {suscrito ? (
              <div className="newsletter__exito" aria-live="polite">
                <p>Gracias por unirte.</p>
              </div>
            ) : (
              <form className="newsletter__formulario" onSubmit={manejarEnvio}>
                <label htmlFor="correo" className="visualmente-oculto">
                  Correo electrónico
                </label>
                <input
                  id="correo"
                  type="email"
                  value={correo}
                  onChange={(evento) => setCorreo(evento.target.value)}
                  placeholder="Tu correo electrónico"
                  className="newsletter__input"
                />
                <Button variant="primary">Unirme ahora</Button>
              </form>
            )}
            <p className="newsletter__nota">
              Sin spam. Cancela cuando quieras.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Newsletter
