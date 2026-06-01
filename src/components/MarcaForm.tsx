import React, { useState, useEffect } from 'react';
import type { Marca, CrearMarca } from '../types';

interface MarcaFormProps {
  marca?: Marca | null;
  onSubmit: (marca: CrearMarca) => void;
  onCancel: () => void;
}

export const MarcaForm: React.FC<MarcaFormProps> = ({ marca, onSubmit, onCancel }) => {
  const [nombre, setNombre] = useState('');
  const [marcaDe, setMarcaDe] = useState('');
  const [errors, setErrors] = useState<{ nombre?: string; marcaDe?: string }>({});

  useEffect(() => {
    if (marca) {
      setNombre(marca.nombre);
      setMarcaDe(marca.marca_de);
    } else {
      setNombre('');
      setMarcaDe('');
    }
    setErrors({});
  }, [marca]);

  const validate = (): boolean => {
    const newErrors: { nombre?: string; marcaDe?: string } = {};
    if (!nombre.trim()) {
      newErrors.nombre = 'El nombre de la marca es obligatorio.';
    } else if (nombre.length < 2) {
      newErrors.nombre = 'El nombre debe tener al menos 2 caracteres.';
    }

    if (!marcaDe.trim()) {
      newErrors.marcaDe = 'El campo "Marca de" es obligatorio.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        nombre: nombre.trim(),
        marca_de: marcaDe.trim(),
      });
    }
  };

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-content glass active" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{marca ? 'Editar Marca' : 'Nueva Marca'}</h2>
          <button className="close-btn" onClick={onCancel} aria-label="Close modal">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form-layout">
          <div className="form-group">
            <label htmlFor="nombre">Nombre de la Marca</label>
            <input
              type="text"
              id="nombre"
              className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
              placeholder="Ej. Apple, Nike, Sony"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            {errors.nombre && <span className="error-message">{errors.nombre}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="marca_de">Marca de (Categoría / Rubro)</label>
            <input
              type="text"
              id="marca_de"
              className={`form-control ${errors.marcaDe ? 'is-invalid' : ''}`}
              placeholder="Ej. Tecnología, Ropa Deportiva"
              value={marcaDe}
              onChange={(e) => setMarcaDe(e.target.value)}
            />
            {errors.marcaDe && <span className="error-message">{errors.marcaDe}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {marca ? 'Guardar Cambios' : 'Crear Marca'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
