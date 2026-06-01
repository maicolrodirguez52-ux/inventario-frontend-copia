import { useState, useEffect } from 'react';
import type { Marca, Producto, CrearMarca, CrearProducto } from './types';
import { marcaService } from './services/marcaService';
import { productoService } from './services/productoService';
import { DashboardMetrics } from './components/DashboardMetrics';
import { MarcaList } from './components/MarcaList';
import { ProductoList } from './components/ProductoList';
import { MarcaForm } from './components/MarcaForm';
import { ProductoForm } from './components/ProductoForm';
import { Toast } from './components/Toast';
import type { ToastType } from './components/Toast';

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

function App() {
  const [activeTab, setActiveTab] = useState<'productos' | 'marcas'>('productos');
  const [productos, setProductos] = useState<Producto[]>([]);
  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Toast notifications
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Modal forms
  const [isBrandModalOpen, setIsBrandModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Marca | null>(null);
  
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Producto | null>(null);

  // Load initial data
  const loadData = async () => {
    setIsLoading(true);
    try {
      const [fetchedMarcas, fetchedProductos] = await Promise.all([
        marcaService.getAll(),
        productoService.getAll(),
      ]);
      setMarcas(fetchedMarcas);
      setProductos(fetchedProductos);
    } catch (err: any) {
      showToast('Error al cargar datos del servidor. Usando almacenamiento local.', 'warning');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (message: string, type: ToastType) => {
    const id = Date.now().toString() + Math.random().toString().substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // ==========================================
  // BRAND CRUD HANDLERS
  // ==========================================
  const handleOpenNewBrand = () => {
    setEditingBrand(null);
    setIsBrandModalOpen(true);
  };

  const handleOpenEditBrand = (marca: Marca) => {
    setEditingBrand(marca);
    setIsBrandModalOpen(true);
  };

  const handleBrandSubmit = async (data: CrearMarca) => {
    try {
      if (editingBrand && editingBrand.id !== undefined) {
        await marcaService.update(editingBrand.id, data);
        showToast('Marca actualizada con éxito.', 'success');
      } else {
        await marcaService.create(data);
        showToast('Marca creada con éxito.', 'success');
      }
      setIsBrandModalOpen(false);
      setEditingBrand(null);
      await loadData();
    } catch (error) {
      showToast('Error al procesar la marca.', 'error');
      console.error(error);
    }
  };

  const handleBrandDelete = async (id: number) => {
    try {
      await marcaService.delete(id);
      showToast('Marca eliminada con éxito (se han limpiado los productos asociados).', 'info');
      await loadData();
    } catch (error) {
      showToast('Error al eliminar la marca.', 'error');
      console.error(error);
    }
  };

  // ==========================================
  // PRODUCT CRUD HANDLERS
  // ==========================================
  const handleOpenNewProduct = () => {
    setEditingProduct(null);
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (producto: Producto) => {
    setEditingProduct(producto);
    setIsProductModalOpen(true);
  };

  const handleProductSubmit = async (data: CrearProducto) => {
    try {
      if (editingProduct && editingProduct.id !== undefined) {
        await productoService.update(editingProduct.id, data);
        showToast('Producto actualizado con éxito.', 'success');
      } else {
        await productoService.create(data);
        showToast('Producto creado con éxito.', 'success');
      }
      setIsProductModalOpen(false);
      setEditingProduct(null);
      await loadData();
    } catch (error) {
      showToast('Error al guardar el producto.', 'error');
      console.error(error);
    }
  };

  const handleProductDelete = async (id: number) => {
    try {
      await productoService.delete(id);
      showToast('Producto eliminado con éxito.', 'info');
      await loadData();
    } catch (error) {
      showToast('Error al eliminar el producto.', 'error');
      console.error(error);
    }
  };

  return (
    <>
      {/* Toast Notification Container */}
      <div className="toasts-portal">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            message={t.message}
            type={t.type}
            onClose={() => removeToast(t.id)}
          />
        ))}
      </div>

      <header>
        <div className="logo-container">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '22px', height: '22px' }}>
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="logo-text">
            <h1>Inventario Pro</h1>
            <p>Panel de Gestión de Stock</p>
          </div>
        </div>

        <div className="nav-tabs">
          <button
            className={`tab-btn ${activeTab === 'productos' ? 'active' : ''}`}
            onClick={() => setActiveTab('productos')}
          >
            <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
            <span>Productos</span>
          </button>
          <button
            className={`tab-btn ${activeTab === 'marcas' ? 'active' : ''}`}
            onClick={() => setActiveTab('marcas')}
          >
            <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M12 22V12" />
            </svg>
            <span>Marcas</span>
          </button>
        </div>
      </header>

      <main className="app-container">
        {/* Dashboard Metrics Overview */}
        <DashboardMetrics productos={productos} marcas={marcas} />

        {/* Content area */}
        {isLoading ? (
          <div className="empty-state glass">
            <div className="logo-icon" style={{ animation: 'spin 1.5s linear infinite', marginBottom: '16px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '20px', height: '20px' }}>
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
            </div>
            <p>Cargando datos de inventario...</p>
            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        ) : activeTab === 'productos' ? (
          <ProductoList
            productos={productos}
            marcas={marcas}
            onEdit={handleOpenEditProduct}
            onDelete={handleProductDelete}
            onAddClick={handleOpenNewProduct}
          />
        ) : (
          <MarcaList
            marcas={marcas}
            onEdit={handleOpenEditBrand}
            onDelete={handleBrandDelete}
            onAddClick={handleOpenNewBrand}
          />
        )}
      </main>

      {/* Brand Form Modal */}
      {isBrandModalOpen && (
        <MarcaForm
          marca={editingBrand}
          onSubmit={handleBrandSubmit}
          onCancel={() => setIsBrandModalOpen(false)}
        />
      )}

      {/* Product Form Modal */}
      {isProductModalOpen && (
        <ProductoForm
          producto={editingProduct}
          marcas={marcas}
          onSubmit={handleProductSubmit}
          onCancel={() => setIsProductModalOpen(false)}
        />
      )}
    </>
  );
}

export default App;
