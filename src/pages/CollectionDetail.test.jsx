// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import CarritoProvider from "../context/CarritoContext"
import { productos } from "../data/productos"
import CollectionDetail from "./CollectionDetail"

const abrir = (ruta) =>
  render(
    <CarritoProvider>
      <MemoryRouter initialEntries={[ruta]}>
        <Routes>
          <Route path="/collections" element={<CollectionDetail />} />
          <Route
            path="/collections/:coleccionId"
            element={<CollectionDetail />}
          />
        </Routes>
      </MemoryRouter>
    </CarritoProvider>,
  )

const nombres = () =>
  screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)

const enlaceActual = () =>
  screen
    .getAllByRole("link")
    .find((enlace) => enlace.getAttribute("aria-current") === "page")
    ?.textContent

afterEach(cleanup)

describe("CollectionDetail", () => {
  it("sin colección muestra todas las piezas", () => {
    abrir("/collections")
    expect(nombres()).toHaveLength(productos.length)
    expect(enlaceActual()).toBe("Todo")
  })

  it("con una colección muestra solo sus piezas", () => {
    abrir("/collections/3")
    const aretes = productos.filter(({ coleccionId }) => coleccionId === 3)
    expect(nombres().sort()).toEqual(aretes.map(({ nombre }) => nombre).sort())
    expect(enlaceActual()).toBe("Aretes")
  })

  it("con una colección que no existe muestra el 404", () => {
    abrir("/collections/99")
    expect(screen.getByText("404")).toBeTruthy()
  })
})
