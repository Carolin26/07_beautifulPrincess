import "./Collections.css"
import Container from "../../components/Container/Container"
import SectionHeading from "../../components/SectionHeading/SectionHeading"
import CollectionCard from "../../components/CollectionCard/CollectionCard"
import Button from "../../components/Button/Button"
import { colecciones } from "../../data/colecciones"

const Collections = () => {
  return (
    <section className="collections" id="collections">
      <Container>
        <div className="collections__encabezado">
          <SectionHeading eyebrow="Nuestras colecciones">
            Para cada ocasión
          </SectionHeading>
          <Button destino="/collections">Ver todo</Button>
        </div>
        <div className="collections__grilla">
          {colecciones.map((coleccion) => (
            <CollectionCard
              key={coleccion.id}
              imagen={coleccion.imagen}
              titulo={coleccion.titulo}
              piezas={coleccion.piezas}
              forma={coleccion.forma}
              enlace={`/collections/${coleccion.id}`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Collections
