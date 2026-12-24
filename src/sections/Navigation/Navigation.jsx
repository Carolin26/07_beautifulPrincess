import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { FaWhatsapp } from "react-icons/fa"
import { LuMenu, LuShoppingBag, LuX } from "react-icons/lu"
import { useCarrito } from "../../context/useCarrito"
import { contacto } from "../../data/contacto"
import { enlacesNavegacion as enlaces } from "../../data/enlacesNavegacion"
import "./Navigation.css"

const Navigation = () => {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { pathname } = useLocation()
  const { totalUnidades } = useCarrito()

  useEffect(() => {
    if (!menuAbierto) return
    const alTecla = (evento) => {
      if (evento.key === "Escape") {
        setMenuAbierto(false)
      }
    }
    document.addEventListener("keydown", alTecla)
    return () => document.removeEventListener("keydown", alTecla)
  }, [menuAbierto])

  const cerrarMenu = () => setMenuAbierto(false)

  const etiquetaCarrito =
    totalUnidades > 0
      ? `${totalUnidades} ${totalUnidades === 1 ? "artículo" : "artículos"} en el carrito`
      : "Carrito"

  return (
    <header
      className={`navigation ${pathname === "/" ? "navigation--portada" : ""}`}
    >
      <nav className="navigation__enlaces" aria-label="Principal">
        {enlaces.map((enlace) => (
          <Link
            key={enlace.texto}
            to={enlace.destino}
            className="navigation__link"
            aria-current={pathname === enlace.destino ? "page" : undefined}
          >
            {enlace.texto}
          </Link>
        ))}
      </nav>

      <Link to="/" className="navigation__logo" onClick={cerrarMenu}>
        BEAUTIFUL PRINCESS
      </Link>

      <div className="navigation__acciones">
        <a
          href={contacto.enlaceWhatsapp}
          target="_blank"
          rel="noreferrer"
          className="navigation__icono"
          aria-label="Escríbenos por WhatsApp"
        >
          <FaWhatsapp size={22} />
        </a>
        <Link
          to="/cart"
          className="navigation__icono"
          aria-label={etiquetaCarrito}
          onClick={cerrarMenu}
        >
          <LuShoppingBag size={22} />
          {totalUnidades}
        </Link>
        <button
          type="button"
          className="navigation__icono navigation__hamburguesa"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? <LuX size={24} /> : <LuMenu size={24} />}
        </button>
      </div>

      {menuAbierto && (
        <nav className="navigation__panel-movil" aria-label="Menú móvil">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.texto}
              to={enlace.destino}
              className="navigation__link-movil"
              onClick={cerrarMenu}
            >
              {enlace.texto}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navigation
