import React from 'react';
import './Carrito.css'; 

function Carrito({ cart, updateCartQuantity, removeFromCart }) {

    const getItemTotal = (item) => {
        return item.precio * item.quantity;
    };

    const getCartTotal = () => {
        return cart.reduce((total, item) => total + getItemTotal(item), 0);
    };

    if (cart.length === 0) {
        return (
            <div className="cart-container empty-cart">
                <h1>Carrito de Compras</h1>
                <p>Tu carrito está vacío.</p>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <h1>Carrito de Compras</h1>
            <div className="cart-items-list">
                {cart.map(item => (
                    <div key={item.id} className="cart-item">

                        <img src={item.imagen} alt={item.nombre} className="cart-item-image" />
                        
                        <div className="cart-item-details">

                            <h3>{item.nombre}</h3>
                            
                            <p>Precio: ${item.precio ? item.precio.toFixed(2) : "0.00"}</p>
                            
                            <div className="cart-item-quantity">
                                <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>-</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>+</button>
                            </div>
                            <p className="cart-item-subtotal">
                                Subtotal: ${getItemTotal(item).toFixed(2)}
                            </p>
                        </div>
                        <button 
                            className="cart-item-remove"
                            onClick={() => removeFromCart(item.id)}
                        >
                            Eliminar
                        </button>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <h2>Total del Carrito</h2>
                <p>${getCartTotal().toFixed(2)}</p>
                <button className="cart-checkout-button">Proceder al Pago</button>
            </div>
        </div>
    );
}

export default Carrito;