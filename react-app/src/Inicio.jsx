import React from 'react';
import './inicio.css';
import heroImage from './assets/Chrono-Trigger.jpg';

function Inicio() {
    return (
        <div className="inicio-page-container">
            <header className="inicio-hero">
                <img 
                    src={heroImage} 
                    alt="Colección de juegos de video" 
                    className="inicio-hero-image"
                />
                <div className="inicio-hero-overlay">
                    <h1 className="inicio-hero-title">Tu Destino de Juegos Definitivo</h1>
                    <p className="inicio-hero-description">
                        Explora una vasta colección de títulos, desde los clásicos atemporales hasta los lanzamientos más recientes. 
                        Inicia sesión para descubrir ofertas exclusivas y construir tu biblioteca de sueños.
                    </p>
                    <a href="/productos" className="inicio-hero-button">Explorar Juegos</a>
                </div>
            </header>

            <section className="inicio-features">
                <div className="feature-item">
                    <i className="fas fa-gamepad feature-icon"></i>
                    <h2 className="feature-title">Amplia Selección</h2>
                    <p className="feature-description">Miles de títulos para todas las plataformas y géneros.</p>
                </div>
                <div className="feature-item">
                    <i className="fas fa-tags feature-icon"></i> 
                    <h2 className="feature-title">Ofertas Exclusivas</h2>
                    <p className="feature-description">Descuentos increíbles para usuarios registrados.</p>
                </div>
                <div className="feature-item">
                    <i className="fas fa-shopping-cart feature-icon"></i>
                    <h2 className="feature-title">Compra Fácil</h2>
                    <p className="feature-description">Proceso de compra seguro y rápido.</p>
                </div>
            </section>

            <section className="inicio-cta">
                <h2 className="cta-title">¿Listo para jugar?</h2>
                <p className="cta-description">
                    Únete a nuestra comunidad de gamers. ¡Regístrate o inicia sesión hoy mismo para empezar tu aventura\!
                </p>
                <div className="cta-buttons">
                    <a href="/login" className="cta-button primary">Iniciar Sesión</a>
                    <a href="/register" className="cta-button secondary">Registrarse</a>
                </div>
            </section>
        </div>
    );
}

export default Inicio;