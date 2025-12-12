import React, { useState } from 'react';
import './productos.css'; 
import './adminProductos.css'; 

function AdminProductos({ products, addProduct, updateProduct, deleteProduct }) {

    const [newProduct, setNewProduct] = useState({
        nombre: '',
        precio: '',
        stock: '',
        imagen: '' 
    });

    const [editingId, setEditingId] = useState(null);
    
    const [editFormData, setEditFormData] = useState({
        nombre: '',
        precio: '',
        stock: '',
        imagen: ''
    });

    const handleImageError = (e) => {
        e.target.src = "https://via.placeholder.com/150?text=Sin+Imagen";
    };

    const handleNewProductChange = (e) => {
        const { name, value } = e.target;
        setNewProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleAddProductSubmit = async (e) => {
        e.preventDefault();
        
        console.log("Botón Agregar presionado");

        if (!newProduct.nombre || !newProduct.precio || !newProduct.stock || !newProduct.imagen) {
            alert("⚠️ Por favor, completa todos los campos.");
            return;
        }

        const success = await addProduct({
            nombre: newProduct.nombre,
            precio: newProduct.precio,
            stock: newProduct.stock,
            imagen: newProduct.imagen
        });

        if (success) {
            alert("✅ Producto agregado correctamente");
            setNewProduct({ nombre: '', precio: '', stock: '', imagen: '' });
        }
    };

    const handleEditClick = (product) => {
        setEditingId(product.id);
        setEditFormData({
            nombre: product.nombre,
            precio: product.precio,
            stock: product.stock,
            imagen: product.imagen || ''
        });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
    };

    const handleEditFormChange = (e) => {
        const { name, value } = e.target;
        setEditFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdateProductSubmit = async (e) => {
        e.preventDefault();
        
        const success = await updateProduct(editingId, {
            nombre: editFormData.nombre,
            precio: editFormData.precio,
            stock: editFormData.stock,
            imagen: editFormData.imagen
        });

        if (success) {
            alert("✅ Producto actualizado correctamente");
            setEditingId(null);
        }
    };

    const handleDeleteClick = async (productId) => {
        if (window.confirm("¿Estás seguro de que quieres eliminar este producto?")) {
            const success = await deleteProduct(productId);
            if (success) {
                alert("🗑️ Producto eliminado");
            }
        }
    };

    return (
        <div className="products-page-container">
            <h1>Panel de Administración</h1>

            <div className="admin-form-container">
                <h2>Agregar Nuevo Producto</h2>
                <form onSubmit={handleAddProductSubmit} className="admin-form">
                    <input 
                        type="text" 
                        name="nombre" 
                        placeholder="Nombre del producto" 
                        value={newProduct.nombre}
                        onChange={handleNewProductChange}
                        required
                    />
                    
                    <div style={{display: 'flex', gap: '10px'}}>
                        <input 
                            type="number" 
                            name="precio" 
                            placeholder="Precio" 
                            value={newProduct.precio}
                            onChange={handleNewProductChange}
                            step="0.01"
                            min="0"
                            required
                        />
                        <input 
                            type="number" 
                            name="stock" 
                            placeholder="Stock" 
                            value={newProduct.stock}
                            onChange={handleNewProductChange}
                            min="0"
                            required
                        />
                    </div>

                    <input 
                        type="url" 
                        name="imagen" 
                        placeholder="URL de la imagen (https://...)" 
                        value={newProduct.imagen}
                        onChange={handleNewProductChange}
                        required
                    />
                    
                    {newProduct.imagen && (
                        <div style={{textAlign: 'center', margin: '10px 0', background: '#f5f5f5', padding: '10px', borderRadius: '5px'}}>
                            <p style={{margin: '0 0 5px 0', fontSize: '0.8rem'}}>Vista previa:</p>
                            <img 
                                src={newProduct.imagen} 
                                alt="Vista previa" 
                                style={{maxHeight: '120px', maxWidth: '100%', objectFit: 'contain'}}
                                onError={handleImageError}
                            />
                        </div>
                    )}

                    <button type="submit" className="admin-button-add">
                        Agregar Producto
                    </button>
                </form>
            </div>

            <hr className="admin-divider" />

            <h2>Gestionar Productos</h2>

            <div className="products-container">
                {products.map(product => (
                    <div key={product.id} className="product-card">
                        
                        {editingId === product.id ? (
                            <form onSubmit={handleUpdateProductSubmit} className="admin-edit-form">
                                <div style={{textAlign: 'center', marginBottom: '10px'}}>
                                    <img 
                                        src={editFormData.imagen} 
                                        alt="Preview Edit" 
                                        style={{height: '100px', objectFit: 'contain'}}
                                        onError={handleImageError}
                                    />
                                </div>

                                <label>URL Imagen:</label>
                                <input 
                                    type="text" 
                                    name="imagen"
                                    value={editFormData.imagen}
                                    onChange={handleEditFormChange}
                                />

                                <label>Nombre:</label>
                                <input 
                                    type="text" 
                                    name="nombre"
                                    value={editFormData.nombre}
                                    onChange={handleEditFormChange}
                                />

                                <label>Precio:</label>
                                <input 
                                    type="number" 
                                    name="precio"
                                    value={editFormData.precio} 
                                    onChange={handleEditFormChange}
                                    step="0.01"
                                    min="0"
                                    required
                                />

                                <label>Stock:</label>
                                <input 
                                    type="number" 
                                    name="stock"
                                    value={editFormData.stock}
                                    onChange={handleEditFormChange}
                                    min="0"
                                    required
                                />
                                <div className="admin-card-buttons">
                                    <button type="submit" className="admin-button-save">Guardar</button>
                                    <button type="button" onClick={handleCancelEdit} className="admin-button-cancel">Cancelar</button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <img 
                                    src={product.imagen} 
                                    alt={product.nombre} 
                                    className="product-image"
                                    onError={handleImageError} 
                                />

                                <h3 className="product-title">{product.nombre}</h3>

                                <p className="product-price">
                                    ${product.precio ? product.precio.toFixed(2) : "0.00"}
                                </p>

                                <p className="product-stock">Stock: {product.stock}</p>

                                <div className="admin-card-buttons">
                                    <button 
                                        onClick={() => handleEditClick(product)} 
                                        className="admin-button-edit"
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        onClick={() => handleDeleteClick(product.id)} 
                                        className="admin-button-delete"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminProductos;