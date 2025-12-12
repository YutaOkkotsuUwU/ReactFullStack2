import React, { useEffect, useState } from 'react';
import Navbar from './Components/Navbar/Navbar.jsx';
import { Route, Routes } from 'react-router-dom'
import { Formulario } from './Components/Formulario/Formulario.jsx';
import { Registro } from './Components/Registro/Registro.jsx';

import Nosotros from './Nosotros.jsx';
import Contacto from './Contacto.jsx';
import Productos from './Productos.jsx';
import Blog from './Blog.jsx';
import Footer from './Components/Footer/Footer.jsx';
import TerminosCondiciones from './Components/Terminos_condiciones/Termi_co.jsx';
import Privacidad from './Components/Privacidad/Privacidad.jsx';
import Carrito from './Carrito.jsx';
import AdminProductos from './AdminProductos.jsx';
import Inicio from './Inicio.jsx'

function App() {

  const current_theme = localStorage.getItem('current_theme');
  const [theme, setTheme] = useState(current_theme? current_theme : 'light');

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/v1/productos');
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        console.error("Error al obtener productos");
      }
    } catch (error) {
      console.error("Error de conexión:", error);
    }
  };

  useEffect(() => {
    if (user) {
      const userCart = localStorage.getItem(`cart_${user.email}`);
      if (userCart) {
        setCart(JSON.parse(userCart));
      } else {
        setCart([]); 
      }
    } else {
      setCart([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  const handleLogin = (userObject) => {
    setUser(userObject);
  };

  const handleLogout = () => {
    setUser(null); 
  };

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateCartQuantity = (productId, amount) => {
    setCart(prevCart => {
      if (amount <= 0) {
        return prevCart.filter(item => item.id !== productId);
      }
      return prevCart.map(item =>
        item.id === productId 
          ? { ...item, quantity: amount } 
          : item
      );
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };
  
  const handleAddProduct = async (nuevoProducto) => {
    try {
        console.log("Enviando a Java:", nuevoProducto);

        const datosLimpios = {
            nombre: nuevoProducto.nombre,
            precio: parseFloat(nuevoProducto.precio) || 0.0,
            stock: parseInt(nuevoProducto.stock) || 0,
            imagen: nuevoProducto.imagen
        };

        const response = await fetch('http://localhost:8081/api/v1/productos/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datosLimpios)
        });

        if (response.ok) {
            fetchProducts(); 
            return true;
        } else {

            const errorText = await response.text(); 
            alert(`❌ Error del Servidor (${response.status}): ${errorText}`);
            console.error("Error Backend:", errorText);
            return false;
        }

    } catch (error) {
        alert(`❌ Error de Conexión: ${error.message}`);
        console.error("Error Catch:", error);
        return false;
    }
  };

  const handleUpdateProduct = async (id, productoActualizado) => {
    try {
        const precioSeguro = parseFloat(productoActualizado.precio);
        const stockSeguro = parseInt(productoActualizado.stock);

        const datosLimpios = {
            id: id,
            nombre: productoActualizado.nombre,
            precio: isNaN(precioSeguro) ? 0.0 : precioSeguro,
            stock: isNaN(stockSeguro) ? 0 : stockSeguro,
            imagen: productoActualizado.imagen
        };

        const response = await fetch(`http://localhost:8081/api/v1/productos/actualizar/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datosLimpios)
        });

        if (response.ok) {
            fetchProducts();
            return true;
        } else {
            const errorText = await response.text();
            alert(`Error al actualizar: ${errorText}`);
        }
    } catch (error) {
        alert(`Error de Conexión: ${error.message}`);
    }
    return false;
  };

  const handleDeleteProduct = async (id) => {
    try {
        const response = await fetch(`http://localhost:8081/api/v1/productos/eliminar/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            fetchProducts();
            return true;
        }
    } catch (error) {
        console.error(error);
    }
    return false;
  };

  useEffect(() => {
    localStorage.setItem('current_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [user]);

    return(
      <>
        <div className={`container ${theme}`}>
          <Navbar 
            theme={theme} 
            setTheme={setTheme}
            user={user} 
            handleLogout={handleLogout}
            cart={cart}
          />

          <Routes>
            <Route path='/' element={<Inicio />} />
            <Route path='/nosotros' element={<Nosotros />} />
            
            <Route path='/iniciar-sesion' element={ 
                !user ? (
                  <Formulario setUser={handleLogin} /> 
                ) : (
                  <Inicio user={user} />
                )
              } 
            />

            <Route path='/registro' element={<Registro />} />
            <Route path='/contacto' element={<Contacto user={user} />} />

            <Route 
              path='/productos' 
              element={<Productos 
                user={user} 
                addToCart={addToCart}
                products={products}
              />} 
            />

            <Route 
              path='/admin-productos'
              element={<AdminProductos 
                products={products}
                addProduct={handleAddProduct}
                updateProduct={handleUpdateProduct}
                deleteProduct={handleDeleteProduct}
              />}
            />

            <Route 
              path='/carrito'
              element={<Carrito 
                cart={cart}
                updateCartQuantity={updateCartQuantity}
                removeFromCart={removeFromCart}
              />}
            />

            <Route path='/blog' element={<Blog />} />
            <Route path='/terminos-y-condiciones' element={<TerminosCondiciones />} />
            <Route path='/politica-de-privacidad' element={<Privacidad/>}/>
            
          </Routes>
        </div>  

        <div className={theme}>
          <Footer theme={theme} setTheme={setTheme} />
        </div>
      </>
    )
}

export default App;