import React, { useState } from 'react';
import type { Producto, Marca } from '../types';

interface ProductoListProps {
  productos: Producto[];
  marcas: Marca[];
  onEdit: (producto: Producto) => void;
  onDelete: (id: number) => void;
  onAddClick: () => void;
}

export const ProductoList: React.FC<ProductoListProps> = ({
  productos,
  marcas,
  onEdit,
  onDelete,
  onAddClick,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMarcaId, setSelectedMarcaId] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const getBrandName = (brandId: number): string => {
    const brand = marcas.find((m) => m.id === brandId);
    return brand ? brand.nombre : 'Marca Desconocida';
  };

  const getStockBadgeClass = (stock: number): string => {
    if (stock === 0) return 'badge-danger';
    if (stock < 5) return 'badge-warning';
    return 'badge-success';
  };

  const getStockText = (stock: number): string => {
    if (stock === 0) return 'Agotado';
    if (stock < 5) return `Bajo Stock (${stock})`;
    return `${stock} Disponibles`;
  };

  const filteredProductos = productos.filter((p) => {
    const matchesSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMarca = selectedMarcaId === '' || p.marca_id.toString() === selectedMarcaId;
    return matchesSearch && matchesMarca;
  });

  const handleDeleteClick = (id?: number, nombre?: string) => {
    if (id === undefined) return;
    if (window.confirm(`¿Estás seguro de que deseas eliminar el producto "${nombre}"?`)) {
      onDelete(id);
    }
  };

  const formatUSD = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(val);
  };

  return (
    <div className="list-wrapper glass">
      <div className="list-header flex-column-mobile">
        <div className="filters-group">
          {/* Search */}
          <div className="search-box">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Brand Filter */}
          <div className="filter-select-wrapper">
            <select
              value={selectedMarcaId}
              onChange={(e) => setSelectedMarcaId(e.target.value)}
              className="filter-select"
            >
              <option value="">Todas las marcas</option>
              {marcas.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="view-toggle">
            <button
              className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Vista de Cuadrícula"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Vista de Tabla"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <button className="btn btn-primary btn-icon btn-mobile-full" onClick={onAddClick}>
          <svg className="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>Nuevo Producto</span>
        </button>
      </div>

      {filteredProductos.length === 0 ? (
        <div className="empty-state">
          <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="9" y1="9" x2="15" y2="9" />
            <line x1="9" y1="13" x2="15" y2="13" />
            <line x1="9" y1="17" x2="13" y2="17" />
          </svg>
          <p>No se encontraron productos registrados.</p>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="products-grid">
          {filteredProductos.map((prod) => (
            <div key={prod.id} className="product-card glass hover-lift">
              <div className="product-card-img">
                <img
                  src={prod.url_imagen}
                  alt={prod.nombre}
                  onError={(e) => {
                    // Fallback image if it fails loading
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';
                  }}
                />
                <span className="product-card-brand">{getBrandName(prod.marca_id)}</span>
                <span className={`product-card-stock-badge ${getStockBadgeClass(prod.stock)}`}>
                  {getStockText(prod.stock)}
                </span>
              </div>
              <div className="product-card-body">
                <h3 className="product-card-title">{prod.nombre}</h3>
                <div className="product-card-price">{formatUSD(prod.precio)}</div>
              </div>
              <div className="product-card-footer">
                <button
                  className="btn btn-secondary-outline btn-sm"
                  onClick={() => onEdit(prod)}
                >
                  <svg className="btn-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  <span>Editar</span>
                </button>
                <button
                  className="btn btn-danger-outline btn-sm"
                  onClick={() => handleDeleteClick(prod.id, prod.nombre)}
                >
                  <svg className="btn-svg-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                  <span>Borrar</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Imagen</th>
                <th>Producto</th>
                <th>Marca</th>
                <th>Precio</th>
                <th>Stock</th>
                <th style={{ width: '150px', textAlign: 'center' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProductos.map((prod) => (
                <tr key={prod.id} className="table-row-animate">
                  <td>
                    <div className="table-img-container">
                      <img
                        src={prod.url_imagen}
                        alt={prod.nombre}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';
                        }}
                      />
                    </div>
                  </td>
                  <td>
                    <div className="table-product-name">{prod.nombre}</div>
                    <span className="table-product-id">ID: #{prod.id}</span>
                  </td>
                  <td>
                    <span className="brand-badge">{getBrandName(prod.marca_id)}</span>
                  </td>
                  <td className="font-mono text-primary font-bold">{formatUSD(prod.precio)}</td>
                  <td>
                    <span className={`stock-indicator-pill ${getStockBadgeClass(prod.stock)}`}>
                      {getStockText(prod.stock)}
                    </span>
                  </td>
                  <td className="action-cells">
                    <button
                      className="btn-action btn-edit"
                      onClick={() => onEdit(prod)}
                      title="Editar Producto"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      className="btn-action btn-delete"
                      onClick={() => handleDeleteClick(prod.id, prod.nombre)}
                      title="Eliminar Producto"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
