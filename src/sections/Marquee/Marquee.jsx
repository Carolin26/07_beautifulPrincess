import "./Marquee.css"
import Ticker from "../../components/Ticker/Ticker"
import { mensajesMarquee } from "../../data/mensajesMarquee"

const Marquee = () => {
  return (
    <section className="marquee" aria-label="Avisos de la tienda">
      <Ticker mensajes={mensajesMarquee} />
    </section>
  )
}

export default Marquee
