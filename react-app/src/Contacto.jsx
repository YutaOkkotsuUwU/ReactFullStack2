import React, { useState } from 'react';
import './Contacto.css';

function Contacto({ user }) {

    const [name, setName] = useState(user ? user.username : ''); 
    const [email, setEmail] = useState(user ? user.email : '');
    const [message, setMessage] = useState('');

    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleSubmit = async (e) => { 
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (!name || !email || !message) {
            setError("Falta campos por rellenar");
            return;
        }

        if (!email.endsWith('@gmail.com')) {
            setError("El correo debe ser una dirección @gmail.com válida");
            return;
        }

        try {
            const response = await fetch('http://localhost:8080/api/users/validate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    email: email, 
                    nombre: name 
                })
            });

            const data = await response.json();

            if (!data.valid) {
                setError(data.message); 
                return;
            }

            const nuevoMensaje = {
                id: Date.now(),
                nombre: name,
                correo: email,
                texto: message,
                fecha: new Date().toLocaleString()
            };

            const mensajesGuardados = JSON.parse(localStorage.getItem('mensajes_contacto') || '[]');
            
            mensajesGuardados.push(nuevoMensaje);
            localStorage.setItem('mensajes_contacto', JSON.stringify(mensajesGuardados));

            setSuccess("Mensaje validado por el servidor y guardado localmente.");
            console.log("Mensaje guardado:", nuevoMensaje);

            setMessage('');
            if (!user) {
                setName('');
                setEmail('');
            }

        } catch (err) {
            console.error(err);
            setError("Error de conexión con el servidor.");
        }
    };

    return (
        <div className="contact-container">
            <h1>Contacto</h1>
            <form onSubmit={handleSubmit} className="contact-form">
                
                <label htmlFor="name">Nombre:</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    readOnly={!!user}
                />

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    readOnly={!!user}
                />

                <label htmlFor="message">Mensaje:</label>
                <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                ></textarea>

                <button type="submit">Enviar</button>
            </form>

            {error && <p className="form-error">{error}</p>}
            {success && <p className="form-success">{success}</p>}
        </div>
    );
}

export default Contacto;