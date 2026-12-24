import { Link } from "react-router-dom"
import { LuArrowDown } from "react-icons/lu"
import "./Intro.css"
import Container from "../../components/Container/Container"
import Button from "../../components/Button/Button"
import { presentacion } from "../../data/portada"

const Intro = () => {
  return (
    <section className="intro">
      <Container>
        <div className="intro__grilla">
          <div>
            <p className="intro__texto">{presentacion.texto}</p>
            <Button variant="outline" destino="/#craftsmanship">
              {presentacion.textoHistoria}
            </Button>
          </div>
          <Link to="/#favorites" className="intro__favoritas">
            {presentacion.textoFavoritas}
            <LuArrowDown aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  )
}

export default Intro
