import './Formulario.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export function Formulario({ setUser }){ 

    const [correo, setCorreo] = useState("")
    const [contraseña, setContraseña] = useState("")
    const [error, setError] = useState(false)

    const navigate = useNavigate();
    
    const handleSubmit = async (e) => { 
        e.preventDefault()

        if(correo === "" || contraseña === "") {
            setError("Todos los campos son obligatorios")
            return
        }

        try {
            const response = await fetch('http://localhost:8080/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: correo, password: contraseña })
            });

            const data = await response.json();

            if (data.type === 'error') {
                setError(data.message); 
            } else if (data.type === 'success') {
                setError(false);

                alert(`¡Bienvenido de nuevo, ${data.user.username}!`); 

                setUser(data.user); 

                navigate('/'); 
            }

        } catch (err) {
            console.error(err);
            setError("No se pudo conectar con el servidor");
        }
    }

    return(
        <section className="formulario-section">
            <h1>Inicio de sesión</h1>
            <form className='formulario' onSubmit={handleSubmit}>
                <input type="email"
                    placeholder='Correo'
                    value={correo}
                    onChange = {e => setCorreo(e.target.value)}
                />
                <input type="password"
                    placeholder='Contraseña'
                    value = {contraseña}
                    onChange={e => setContraseña(e.target.value)}
                />
                <button>Iniciar sesión</button>
            </form>

            {error && <p className="form-error"> {error}</p> }

            <p className="registro-link">
                ¿No tienes una cuenta? <Link to="/registro">Regístrate aquí</Link>
            </p>
        </section>
    )
}