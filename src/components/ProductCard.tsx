interface ProductCardProps {
  nombre: string;
  precio: number;
  categoria: string;
  onAgregar: () => void;
}


function ProductCard({ nombre, precio, categoria, onAgregar }: ProductCardProps) {
  return (
    <div className="product-card">
      <h3>{nombre}</h3>
      <p>Precio: {precio}</p>
      <p>Categoría: {categoria}</p>
      <button onClick={onAgregar}>Agregar al carrito</button>
    </div>
  );
}

export default ProductCard;