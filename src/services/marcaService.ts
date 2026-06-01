import { apiClient, isNetworkError, mockStorage } from './api';
import type { Marca, CrearMarca } from '../types';

export const marcaService = {
  async getAll(): Promise<Marca[]> {
    try {
      const response = await apiClient.get<Marca[]>('/marcas');
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn('API offline. Usando datos locales de Marcas (LocalStorage).');
        return mockStorage.getMarcas();
      }
      throw error;
    }
  },

  async getById(id: number): Promise<Marca> {
    try {
      const response = await apiClient.get<Marca>(`/marcas/${id}`);
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn(`API offline. Obteniendo marca ${id} de LocalStorage.`);
        const marcas = mockStorage.getMarcas();
        const marca = marcas.find(m => m.id === id);
        if (!marca) throw new Error('Marca no encontrada localmente.');
        return marca;
      }
      throw error;
    }
  },

  async create(marca: CrearMarca): Promise<Marca> {
    try {
      const response = await apiClient.post<Marca>('/marcas', marca);
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn('API offline. Creando marca en LocalStorage.');
        const marcas = mockStorage.getMarcas();
        const newId = marcas.length > 0 ? Math.max(...marcas.map(m => m.id || 0)) + 1 : 1;
        const newMarca: Marca = { ...marca, id: newId };
        marcas.push(newMarca);
        mockStorage.setMarcas(marcas);
        return newMarca;
      }
      throw error;
    }
  },

  async update(id: number, marca: CrearMarca): Promise<Marca> {
    try {
      const response = await apiClient.put<Marca>(`/marcas/${id}`, marca);
      return response.data;
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn(`API offline. Actualizando marca ${id} en LocalStorage.`);
        const marcas = mockStorage.getMarcas();
        const index = marcas.findIndex(m => m.id === id);
        if (index === -1) throw new Error('Marca no encontrada localmente.');
        const updatedMarca: Marca = { ...marca, id };
        marcas[index] = updatedMarca;
        mockStorage.setMarcas(marcas);
        return updatedMarca;
      }
      throw error;
    }
  },

  async delete(id: number): Promise<void> {
    try {
      await apiClient.delete(`/marcas/${id}`);
    } catch (error) {
      if (isNetworkError(error)) {
        console.warn(`API offline. Eliminando marca ${id} en LocalStorage.`);
        const marcas = mockStorage.getMarcas();
        const updatedMarcas = marcas.filter(m => m.id !== id);
        mockStorage.setMarcas(updatedMarcas);
        
        // Cascade delete products under this brand? Or let it be.
        // Let's also clean up products associated with the deleted brand.
        const productos = mockStorage.getProductos();
        const updatedProductos = productos.filter(p => p.marca_id !== id);
        mockStorage.setProductos(updatedProductos);
        return;
      }
      throw error;
    }
  }
};
