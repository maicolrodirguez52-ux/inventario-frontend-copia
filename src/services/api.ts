import axios from 'axios';
import type { Marca, Producto } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // 5 seconds timeout
});

// ==========================================
// MOCK DATA INITIALIZATION (LOCAL STORAGE FALLBACK)
// ==========================================

const MOCK_MARCAS_KEY = 'inventario_mock_marcas';
const MOCK_PRODUCTOS_KEY = 'inventario_mock_productos';

const INITIAL_MARCAS: Marca[] = [
  { id: 1, nombre: 'Apple', marca_de: 'Tecnología y Electrónica' },
  { id: 2, nombre: 'Nike', marca_de: 'Ropa y Calzado Deportivo' },
  { id: 3, nombre: 'Sony', marca_de: 'Entretenimiento y Audio' },
  { id: 4, nombre: 'Nestlé', marca_de: 'Alimentos y Bebidas' },
];

const INITIAL_PRODUCTOS: Producto[] = [
  {
    id: 1,
    nombre: 'iPhone 15 Pro',
    precio: 999.99,
    stock: 12,
    marca_id: 1,
    url_imagen: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    nombre: 'Audífonos Sony WH-1000XM5',
    precio: 349.99,
    stock: 8,
    marca_id: 3,
    url_imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    nombre: 'Zapatillas Nike Air Max',
    precio: 129.99,
    stock: 3,
    marca_id: 2,
    url_imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    nombre: 'Consola PlayStation 5 Slim',
    precio: 499.99,
    stock: 0,
    marca_id: 3,
    url_imagen: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&auto=format&fit=crop&q=80',
  },
];

export const initLocalStorageMock = () => {
  if (!localStorage.getItem(MOCK_MARCAS_KEY)) {
    localStorage.setItem(MOCK_MARCAS_KEY, JSON.stringify(INITIAL_MARCAS));
  }
  if (!localStorage.getItem(MOCK_PRODUCTOS_KEY)) {
    localStorage.setItem(MOCK_PRODUCTOS_KEY, JSON.stringify(INITIAL_PRODUCTOS));
  }
};

// Execute initialization
if (typeof window !== 'undefined') {
  initLocalStorageMock();
}

// Helper to determine if we should fallback (network error or connection refused)
export const isNetworkError = (error: any): boolean => {
  return !error.response || error.code === 'ERR_NETWORK' || error.message === 'Network Error';
};

// ==========================================
// LOCAL STORAGE CRUD UTILITIES
// ==========================================

export const mockStorage = {
  getMarcas: (): Marca[] => {
    return JSON.parse(localStorage.getItem(MOCK_MARCAS_KEY) || '[]');
  },
  setMarcas: (marcas: Marca[]) => {
    localStorage.setItem(MOCK_MARCAS_KEY, JSON.stringify(marcas));
  },
  getProductos: (): Producto[] => {
    return JSON.parse(localStorage.getItem(MOCK_PRODUCTOS_KEY) || '[]');
  },
  setProductos: (productos: Producto[]) => {
    localStorage.setItem(MOCK_PRODUCTOS_KEY, JSON.stringify(productos));
  },
};
