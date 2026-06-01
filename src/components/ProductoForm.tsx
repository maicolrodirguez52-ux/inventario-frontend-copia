import React, { useState, useEffect } from 'react';
import type { Producto, CrearProducto, Marca } from '../types';

interface ProductoFormProps {
  producto?: Producto | null;
  marcas: Marca[];
  onSubmit: (producto: CrearProducto) => void;
  onCancel: () => void;
}

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';

export const ProductoForm: React.FC<ProductoFormProps> = ({ producto, marcas, onSubmit, onCancel }) => {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [urlImagen, setUrlImagen] = useState('');
  const [marcaId, setMarcaId] = useState('');
  
  const [errors, setErrors] = useState<{
    nombre?: string;
    precio?: string;
    stock?: string;
    urlImagen?: string;
    marcaId?: string;
  }>({});

  useEffect(() => {
    if (producto) {
      setNombre(producto.nombre);
      setPrecio(producto.precio.toString());
      setStock(producto.stock.toString());
      setUrlImagen(producto.url_imagen);
      setMarcaId(producto.marca_id.toString());
    } else {
      setNombre('');
      setPrecio('');
      setStock('');
      setUrlImagen('');
      // Preselect the first brand if available
      setMarcaId(marcas.length > 0 ? marcas[0].id?.toString() || '' : '');
    }
    setErrors({});
  }, [producto, marcas]);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!nombre.trim()) {
      newErrors.nombre = 'El nombre del producto es obligatorio.';
    }

    const parsedPrecio = parseFloat(precio);
    if (!precio.trim()) {
      newErrors.precio = 'El precio es obligatorio.';
    } else if (isNaN(parsedPrecio) || parsedPrecio <= 0) {
      newErrors.precio = 'El precio debe ser un número mayor a 0.';
    }

    const parsedStock = parseInt(stock, 10);
    if (!stock.trim()) {
      newErrors.stock = 'El stock es obligatorio.';
    } else if (isNaN(parsedStock) || parsedStock < 0) {
      newErrors.stock = 'El stock debe ser un número entero mayor o igual a 0.';
    }

    if (!marcaId) {
      newErrors.marcaId = 'Debes seleccionar una marca. Si no hay, crea una primero.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        nombre: nombre.trim(),
        precio: parseFloat(precio),
        stock: parseInt(stock, 10),
        url_imagen: urlImagen.trim() || DEFAULT_IMAGE,
        marca_id: parseInt(marcaId, 10),
      });
    }
  };

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-content glass active" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{producto ? 'Editar Producto' : 'Nuevo Producto'}</h2>
          <button className="close-btn" onClick={onCancel} aria-label="Close modal">
            &times;
          </button>
        </div>

        {marcas.length === 0 ? (
          <div className="alert alert-warning-inline">
            <svg className="alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            </svg>
            <div>
              <strong>¡Atención!</strong> Debes crear al menos una <strong>marca</strong> antes de poder registrar un producto.
            </div>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="form-layout">
          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="prod-nombre">Nombre del Producto</label>
              <input
                type="text"
                id="prod-nombre"
                className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                placeholder="Ej. iPhone 15 Pro, Zapatillas"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={marcas.length === 0}
              />
              {errors.nombre && <span className="error-message">{errors.nombre}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="prod-marca">Marca</label>
              <select
                id="prod-marca"
                className={`form-control ${errors.marcaId ? 'is-invalid' : ''}`}
                value={marcaId}
                onChange={(e) => setMarcaId(e.target.value)}
                disabled={marcas.length === 0}
              >
                <option value="" disabled>Selecciona una marca</option>
                {marcas.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nombre} ({m.marca_de})
                  </option>
                ))}
              </select>
              {errors.marcaId && <span className="error-message">{errors.marcaId}</span>}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="prod-precio">Precio ($ USD)</label>
              <input
                type="number"
                step="any"
                id="prod-precio"
                className={`form-control ${errors.precio ? 'is-invalid' : ''}`}
                placeholder="Ej. 999.99"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                disabled={marcas.length === 0}
              />
              {errors.precio && <span className="error-message">{errors.precio}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="prod-stock">Stock Disponible</label>
              <input
                type="number"
                step="1"
                id="prod-stock"
                className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
                placeholder="Ej. 10"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                disabled={marcas.length === 0}
              />
              {errors.stock && <span className="error-message">{errors.stock}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="prod-url">URL de la Imagen</label>
            <input
              type="url"
              id="prod-url"
              className={`form-control ${errors.urlImagen ? 'is-invalid' : ''}`}
              placeholder="Ej. https://images.unsplash.com/... (opcional)"
              value={urlImagen}
              onChange={(e) => setUrlImagen(e.target.value)}
              disabled={marcas.length === 0}
            />
          </div>

          {/* Real-time Image Preview */}
          <div className="image-preview-box">
            <span className="preview-label">Vista Previa:</span>
            <div className="preview-container glass">
              <img
                src={urlImagen.trim() || DEFAULT_IMAGE}
                alt="Vista previa del producto"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = DEFAULT_IMAGE;
                }}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={marcas.length === 0}>
              {producto ? 'Guardar Cambios' : 'Crear Producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
