import React from 'react';
import './Nosotros.css';
import juego from '../src/assets/R.jpeg'

function Nosotros() {
    
    return (
        
        <div className="nosotros-container">
            
            <h1>Sobre Nosotros</h1>

            <p>
                En "El Respawn del Vecino", llevamos más de 5 años ofreciendo servicios de entrega de videojuegos y accesorios en todo Chile. Nuestra misión es proporcionar a los gamers la mejor experiencia de compra y entrega, asegurando que cada pedido llegue a tiempo y en perfectas condiciones.
            </p>
            
            <p>
                Con sede en Santiago, hemos expandido nuestras operaciones a diversas ciudades, incluyendo Valparaíso, Concepción, La Serena, Antofagasta y Temuco. Nos enorgullece ser la opción preferida para los entusiastas de los videojuegos en todo el país.
            </p>
            
            <p>
                Nuestro equipo está compuesto por apasionados gamers que entienden las necesidades de nuestros clientes. Ofrecemos una amplia gama de productos, desde los últimos lanzamientos hasta accesorios exclusivos, todo con la garantía de un servicio al cliente excepcional.
            </p>
            
            <p>
                ¡Únete a nuestra comunidad y descubre por qué somos el mejor aliado para tus aventuras de gaming!
            
            </p>

            <img src={juego} alt="fondo" />
        
        </div>
    
    );

}

export default Nosotros;