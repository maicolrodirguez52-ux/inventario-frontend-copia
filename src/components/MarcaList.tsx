import React, { useState } from 'react';
import type { Marca } from '../types';

interface MarcaListProps {
  marcas: Marca[];
  onEdit: (marca: Marca) => void;
  onDelete: (id: number) => void;
  onAddClick: () => void;
}

export const MarcaList: React.FC<MarcaListProps> = ({ marcas, onEdit, onDelete, onAddClick }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMarcas = marcas.filter(
    (m) =>
      m.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.marca_de.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteClick = (id?: number, nombre?: string) => {
    if (id === undefined) return;
    if (window.confirm(`¿Estás seguro de que deseas eliminar la marca "${nombre}"? Se eliminarán también todos los productos asociados.`)) {
      onDelete(id);
    }
  };

  return (
    <div className="list-wrapper glass">
      <div className="list-header">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar marcas por nombre o categoría..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-primary btn-icon" onClick={onAddClick}>
          <svg className="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span>Nueva Marca</span>
        </button>
      </div>

      <div className="table-responsive">
        {filteredMarcas.length === 0 ? (
          <div className="empty-state">
            <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
            <p>No se encontraron marcas registradas.</p>
          </div>
        ) : (
          <table className="custom-table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>ID</th>
                <th>Nombre</th>
                <th>Categoría / Tipo (Marca De)</th>
                <th style={{ width: '150px', textAlign: 'center' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredMarcas.map((marca) => (
                <tr key={marca.id} className="table-row-animate">
                  <td className="text-secondary font-mono">#{marca.id}</td>
                  <td>
                    <span className="brand-badge">{marca.nombre}</span>
                  </td>
                  <td className="text-secondary">{marca.marca_de}</td>
                  <td className="action-cells">
                    <button
                      className="btn-action btn-edit"
                      onClick={() => onEdit(marca)}
                      title="Editar Marca"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      className="btn-action btn-delete"
                      onClick={() => handleDeleteClick(marca.id, marca.nombre)}
                      title="Eliminar Marca"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        <line x1="10" y1="11" x2="10" y2="17" />
                        <line x1="14" y1="11" x2="14" y2="17" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
