import React from 'react'
import { useState } from 'react'
import './Navbar.css'
import { Link, useNavigate } from 'react-router-dom'

import logo_light from '../../Assets/logo_png_w.png'
import logo_black from '../../Assets/logo_png_b.png'
import search_icon_light from '../../Assets/search-w.png'
import search_icon_black from '../../Assets/search-b.png'
import toogle_black from '../../Assets/day.png'
import toogle_light from '../../Assets/night.png'
import user_light from '../../assets/user_b.png'
import user_black from '../../assets/user_w.png' 
import carrito_ligth from '../../assets/carrito_b.png'; 
import carrito_black from '../../assets/carrito_w.png';

function Navbar ({ theme, setTheme, user, handleLogout, cart })  {
  
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggle_mode = () => {
    
    theme == 'light' ? setTheme('dark') : setTheme('light');
  
  }

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const onLogoutClick = () => {
        handleLogout(null);
        setIsDropdownOpen(false);
        navigate('/iniciar-sesion');
  }

  return (
    
    <div className='navbar'>
      
      <img src={theme == 'light' ? logo_light : logo_black} alt='' className='logo'/>
      
      <ul>

        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/nosotros">Nosotros</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/blog">Blog</Link></li>

      </ul>

      <div className='search-box'>

          <input type='text' placeholder='Buscar'/>
          <img src={theme == 'light' ? search_icon_light : search_icon_black} alt="" />

      </div>

      <img onClick={() => {toggle_mode()}} src={theme == 'light' ? toogle_light : toogle_black} alt="" className="toogle-icon"/>

      <Link to="/carrito" className="navbar-cart-link">

          <img 
            src={theme === 'light' ? carrito_ligth : carrito_black} 
            alt="Carrito" 
            className="navbar-cart-icon"
          />

          {totalItems > 0 && (

            <span className="navbar-cart-badge">{totalItems}</span>
          
          )}
          
        </Link>

      <div className='navbar-user'>
        
        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className='user-icon-toggle-btn'>
          <img src={theme == 'light' ? user_light : user_black} alt="user-icon" />
        </button>

        {user && <span className='navbar-username-below'>{user.username}</span>}

        {isDropdownOpen && (

            <div className='user-dropdown'>
                
                { user ? (

                    <button onClick={onLogoutClick} className="dropdown-link">

                        Cerrar Sesión

                    </button>

                ) : (

                    <Link 
                      to="/iniciar-sesion" 
                      onClick={() => setIsDropdownOpen(false)}
                      className="dropdown-link"
                    >

                      Iniciar Sesión

                    </Link>

                )}
                
            </div>
        )}
      </div>
    </div>
  )
}

export default Navbar;