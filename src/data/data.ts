export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
}

export const productos: Producto[] = [
  { id: 1, nombre: "Rutini", precio: 15000, categoria: "Vinos" },
  { id: 2, nombre: "Heineken", precio: 3500, categoria: "Cervezas" },
  { id: 3, nombre: "Lopez", precio: 9000, categoria: "Vinos" },
  { id: 4, nombre: "Santa Julia", precio: 9000, categoria: "Vinos" },
  { id: 5, nombre: "Corona", precio: 3000, categoria: "Cervezas" },
  { id: 6, nombre: "Trumpeter", precio: 10000, categoria: "Vinos" },
];