import { Link } from "react-router-dom"
import "./Button.css"

// Con `destino` se dibuja como enlace; sin él, como <button>.
function Button({
  children,
  variant = "primary",
  destino,
  onClick,
  type,
  disabled,
  className = "",
}) {
  const clases = `boton boton--${variant} ${className}`

  if (destino) {
    return (
      <Link to={destino} className={clases}>
        {children}
      </Link>
    )
  }

  return (
    <button
      className={clases}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button
