import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Registro.css'

export function Registro(){ 

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contraseña, setContraseña] = useState("");

    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleSubmit = async (e) => { 
        e.preventDefault();
        setError(null);
        setSuccess(null);
        
        console.log("Botón Crear presionado..."); 

        if (nombre === "" || correo === "" || contraseña === "") {
            setError("⚠️ Faltan campos por rellenar");
            return;
        }

        const nuevoUsuario = {
            username: nombre, 
            email: correo,
            password: contraseña
        };

        console.log("Enviando usuario:", nuevoUsuario);

        try {

            const response = await fetch('http://localhost:8080/api/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(nuevoUsuario)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Error encontrado: ${errorText}`);
            }

            const data = await response.json();

            console.log("Respuesta servidor:", data);

            if (data.type === 'error' || data.type === 'warning') {
                setError(data.message); 
            } else if (data.type === 'success') {
                setSuccess("✅ " + data.message); 
                setNombre("");
                setCorreo("");
                setContraseña("");
            }

        } catch (err) {
            setError(`❌ Error: ${err.message}`);
            console.error("Error Fetch:", err);
        }
    }

    return(
        <section className="registro-section">
            <h1>Crear Cuenta</h1>
            <form className='formulario' onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Nombre"
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                />
                <input 
                    type="email" 
                    placeholder="Correo (ej: tu@gmail.com)"
                    value={correo}
                    onChange={e => setCorreo(e.target.value)}
                />
                <input 
                    type="password" 
                    placeholder="Contraseña"
                    value={contraseña}
                    onChange={e => setContraseña(e.target.value)}
                />
                <button type="submit">Crear cuenta</button>
            </form>

            {error && <p className="form-error" style={{color: 'red', marginTop: '10px'}}>{error}</p>}
            {success && <p className="form-success" style={{color: 'green', marginTop: '10px'}}>{success}</p>}
                
            <p className="login-link">
                ¿Ya tienes una cuenta? <Link to="/iniciar-sesion">Inicia sesión aquí</Link>
            </p>
        </section>
    )
}
export default Registro;