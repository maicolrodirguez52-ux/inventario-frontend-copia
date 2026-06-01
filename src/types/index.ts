// ==========================================
// MODELOS DE MARCA
// ==========================================

export interface Marca {
    id?: number; // El '?' indica que es opcional/autogenerado
    nombre: string;
    marca_de: string;
}

// Crea el tipo omitiendo el ID automáticamente
export type CrearMarca = Omit<Marca, 'id'>;


// ==========================================
// MODELOS DE PRODUCTO
// ==========================================

export interface Producto {
    id?: number;
    url_imagen: string;
    nombre: string;
    precio: number;   // Soporta enteros y decimales (int/float)
    stock: number;
    marca_id: number; // Llave foránea que conecta con Marca.id
}

// Crea el tipo omitiendo el ID automáticamente
export type CrearProducto = Omit<Producto, 'id'>;
