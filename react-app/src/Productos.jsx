import React from "react";
import './productos.css';

function Productos({ user, addToCart, products }) {

    const handleAddToCart = (product) => {
        if (!user) {
            alert("Por favor, inicia sesión para agregar productos al carrito.");
        } else {
            if (product.stock <= 0) {
                alert("Lo sentimos, este producto está agotado.");
                return;
            }

            addToCart(product);
            
            alert(`${product.nombre} ha sido agregado al carrito.`); 
        }
    };

    return (
        <div className="products-page-container">

            <h1>Nuestros Productos</h1>

            <div className="products-container">

                {products.length === 0 && <p>Cargando productos...</p>}

                {products.map(product => (

                    <div key={product.id} className="product-card">
                        
                        <img 
                            src={product.imagen} 
                            alt={product.nombre} 
                            className="product-image" 
                        />

                        <h3 className="product-title">{product.nombre}</h3>

                        <p className="product-price">${product.precio.toFixed(2)}</p>

                        {product.stock > 0 ? (
                            <p className="product-stock-display">En stock: {product.stock}</p>
                        ) : (
                            <p className="product-stock-display sold-out">Agotado</p>
                        )}

                        <button 
                            className="product-add-button"
                            onClick={() => handleAddToCart(product)}
                            disabled={product.stock <= 0}
                        >
                            {product.stock > 0 ? "Agregar al Carrito" : "Agotado"}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Productos;