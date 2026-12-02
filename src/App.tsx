import './App.css'
import ProductCard from "./components/ProductCard";
import { productos } from "./data/data";
import { useState, useEffect } from "react";

function App() {
  const [cantidadCarrito, setCantidadCarrito] = useState(() =>
    Number(localStorage.getItem("cart") ?? "0")
  );

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");

  useEffect(() => {
    localStorage.setItem("cart", String(cantidadCarrito));
  }, [cantidadCarrito]); // ← array de dependencias


  const agregarAlCarrito = () => {
    setCantidadCarrito(cantidadCarrito + 1)
  };

  const productosFiltrados =
    categoriaSeleccionada === "Todas"
      ? productos
      : productos.filter((producto) => producto.categoria === categoriaSeleccionada);

  return (
    <div>
      <h1>Productos</h1>
      <p>Cantidad en el carrito: {cantidadCarrito}</p>

      <select
        value={categoriaSeleccionada}
        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
      >
        <option value="Todas">Todas</option>
        <option value="Vinos">Vinos</option>
        <option value="Cervezas">Cervezas</option>
      </select>

      {productosFiltrados.map((producto) => (
        <ProductCard
          key={producto.id}
          nombre={producto.nombre}
          precio={producto.precio}
          categoria={producto.categoria}
          onAgregar={agregarAlCarrito}
        />
      ))}
    </div>
  );
}

export default App;
