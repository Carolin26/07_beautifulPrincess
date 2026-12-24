import "./Hero.css"
import Container from "../../components/Container/Container"
import Button from "../../components/Button/Button"
import { portada } from "../../data/portada"

const Hero = () => {
  return (
    <section className="hero">
      <Container>
        <div className="hero__fotos">
          {portada.fotos.map(({ imagen, alt, forma }) => (
            <img
              key={forma}
              src={imagen}
              alt={alt}
              className={`hero__foto hero__foto--${forma}`}
            />
          ))}
        </div>
        <div className="hero__pie">
          <h1 className="hero__titulo">{portada.titulo}</h1>
          <Button destino="/collections" className="hero__accion">
            {portada.textoAccion}
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default Hero
