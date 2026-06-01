import React from 'react';
import type { Producto, Marca } from '../types';

interface DashboardMetricsProps {
  productos: Producto[];
  marcas: Marca[];
}

export const DashboardMetrics: React.FC<DashboardMetricsProps> = ({ productos, marcas }) => {
  const totalProductos = productos.length;
  const totalMarcas = marcas.length;
  
  const totalStock = productos.reduce((acc, curr) => acc + curr.stock, 0);
  
  const valorInventario = productos.reduce((acc, curr) => acc + (curr.precio * curr.stock), 0);
  
  const stockCritico = productos.filter(p => p.stock > 0 && p.stock < 5).length;
  const sinStock = productos.filter(p => p.stock === 0).length;

  const formatUSD = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(val);
  };

  return (
    <div className="metrics-grid">
      <div className="metric-card glass">
        <div className="metric-header">
          <span className="metric-title">Productos en Catálogo</span>
          <div className="metric-icon-bg bg-blue">
            <svg className="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
        </div>
        <div className="metric-value">{totalProductos}</div>
        <div className="metric-footer text-blue">Artículos registrados ({totalMarcas} marcas)</div>
      </div>

      <div className="metric-card glass">
        <div className="metric-header">
          <span className="metric-title">Valor de Inventario</span>
          <div className="metric-icon-bg bg-green">
            <svg className="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
        </div>
        <div className="metric-value">{formatUSD(valorInventario)}</div>
        <div className="metric-footer text-green">Valorización total disponible</div>
      </div>

      <div className="metric-card glass">
        <div className="metric-header">
          <span className="metric-title">Stock Físico Total</span>
          <div className="metric-icon-bg bg-purple">
            <svg className="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
        </div>
        <div className="metric-value">{totalStock}</div>
        <div className="metric-footer text-purple">Unidades en almacén</div>
      </div>

      <div className="metric-card glass">
        <div className="metric-header">
          <span className="metric-title">Alertas de Stock</span>
          <div className="metric-icon-bg bg-orange">
            <svg className="metric-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
        </div>
        <div className="metric-stats">
          <div className="stat-sub">
            <span className="stat-num text-red">{sinStock}</span>
            <span className="stat-label">Agotados</span>
          </div>
          <div className="stat-sub">
            <span className="stat-num text-orange">{stockCritico}</span>
            <span className="stat-label">Stock Crítico (&lt; 5)</span>
          </div>
        </div>
        <div className="metric-footer text-orange">Niveles de atención urgente</div>
      </div>
    </div>
  );
};
