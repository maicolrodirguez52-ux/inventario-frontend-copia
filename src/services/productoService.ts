import { apiClient, isNetworkError, mockStorage } from './api';
import type { Producto, CrearProducto } from '../types';

export const productoService = {
  async getAll(): Promise<Producto[]> {
    try {
      const response = await apiClient.get<Producto[]>('/productos');
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn('API offline. Usando datos locales de Productos (LocalStorage).');
        return mockStorage.getProductos();
      }
      throw error;
    }
  },

  async getById(id: number): Promise<Producto> {
    try {
      const response = await apiClient.get<Producto>(`/productos/${id}`);
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn(`API offline. Obteniendo producto ${id} de LocalStorage.`);
        const productos = mockStorage.getProductos();
        const producto = productos.find(p => p.id === id);
        if (!producto) throw new Error('Producto no encontrado localmente.');
        return producto;
      }
      throw error;
    }
  },

  async create(producto: CrearProducto): Promise<Producto> {
    try {
      const response = await apiClient.post<Producto>('/productos', producto);
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn('API offline. Creando producto en LocalStorage.');
        const productos = mockStorage.getProductos();
        const newId = productos.length > 0 ? Math.max(...productos.map(p => p.id || 0)) + 1 : 1;
        const newProducto: Producto = { ...producto, id: newId };
        productos.push(newProducto);
        mockStorage.setProductos(productos);
        return newProducto;
      }
      throw error;
    }
  },

  async update(id: number, producto: CrearProducto): Promise<Producto> {
    try {
      const response = await apiClient.put<Producto>(`/productos/${id}`, producto);
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn(`API offline. Actualizando producto ${id} en LocalStorage.`);
        const productos = mockStorage.getProductos();
        const index = productos.findIndex(p => p.id === id);
        if (index === -1) throw new Error('Producto no encontrado localmente.');
        const updatedProducto: Producto = { ...producto, id };
        productos[index] = updatedProducto;
        mockStorage.setProductos(productos);
        return updatedProducto;
      }
      throw error;
    }
  },

  async delete(id: number): Promise<void> {
    try {
      await apiClient.delete(`/productos/${id}`);
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn(`API offline. Eliminando producto ${id} en LocalStorage.`);
        const productos = mockStorage.getProductos();
        const updatedProductos = productos.filter(p => p.id !== id);
        mockStorage.setProductos(updatedProductos);
        return;
      }
      throw error;
    }
  }
};
