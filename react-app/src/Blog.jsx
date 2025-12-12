import React from 'react';

import silksong_img from './assets/silksong.jpg';
import juego_img from './assets/genshin.jpg';
import chrono from './assets/Chrono-Trigger.jpg'
import elden from './assets/elden-ring-108.jpg'
import metal from './assets/Metal-Gear-Solid-Delta-Snake-Eater-1536x864.jpg'
import earthbound from './assets/earthbound.jpg'
import './Blog.css';

function Blog() {
  return (
    <main className="blog-container">
      <h1>Blog</h1>

      <section className="articles">

        <article className="post">

          <h2>Genshin Impact</h2>

          <img src={juego_img} alt="Genshin Impact" />

          <span className="date">10 de septiembre, 2025</span>

          <p>
            La nueva versión de Genshin Impact abre Nod Krai, suma tres personajes jugables y celebra su quinto aniversario con recompensas exclusivas y un evento global de arte para la comunidad.
          </p>

          <a href="https://vandal.elespanol.com/noticia/1350783272/genshin-impact-abre-nod-krai-en-su-gran-actualizacion-anual-y-celebra-su-quinto-aniversario/" className="blog-btn">Leer más</a>

        </article>

        <article className="post">

          <h2>Hollow Knight: Silksong</h2>

          <img src={silksong_img} alt="Hollow Knight: Silksong" />

          <span className="date">09 de septiembre, 2025</span>

          <p>
            El nuevo parche de Hollow Knight: Silksong ha llegado, y con él, una serie de ajustes destinados a facilitar la experiencia de juego. Team Cherry ha tomado nota de las opiniones de los jugadores y ha implementado cambios.
          </p>

          <a href="https://vandal.elespanol.com/noticia/1350783255/hollow-knight-silksong-recibe-su-primer-parche-con-ajustes-para-facilitar-el-inicio-de-la-aventura/" className="blog-btn">Leer más</a>

        </article>

        <article className="post">

          <h2>Chrono Trigger</h2>

          <img src={chrono} alt="" />

          <span className='date'>11 de marzo, 2025</span>
          
          <p>Hoy se cumple 30 años del lanzamiento de este mitíco JRPG en Japón, y Square Enix ha anunciado que lo va a anunciar con varios proyectos, empezando este sábado con un concierto en directo.</p>

          <a href="https://vandal.elespanol.com/noticia/1350778753/chrono-trigger-celebrara-sus-30-anos-con-eventos-especiales-mas-alla-de-los-videojuegos/" className="blog-btn">Leer más</a>

        </article>

        <article className='post'>

          <h2>Elden ring Nightreign</h2>

          <img src={elden} alt="" />

          <span className='date'>11 de septiembre, 2025</span>
          
          <p>La nueva versión de Genshin Impact abre Nod Krai, suma tres personajes jugables y celebra su quinto aniversario con recompensas exclusivas y un evento global de arte para la comunidad.</p>
          
          <a href="https://www.hobbyconsolas.com/noticias/nueva-actualizacion-gratuita-elden-ring-nightreign-anade-modo-deep-night-enemigos-mejorados-reliquias-mejoras-armas-1483115" class="blog-btn">Leer más</a>
           

        </article>

        <article className='post'>
          
          <h2>Metal Gear Solid Delta: Snake Eater</h2>
          
          <img src={metal} alt="" />

          <span className='date'>09 de septiembre, 2025</span>
          
          <p>Metal Gear Solid Delta: Snake Eater recibe el parche 1.1.3 en consolas, que próximamente llegará a PC, con alguna nueva opción de control y otras correciones.</p>
          
          <a href="https://vandal.elespanol.com/noticia/1350783239/konami-actualiza-metal-gear-solid-delta-que-cambia-en-la-version-113-para-ps5-y-xbox-series/" class="blog-btn">Leer más</a>

        </article>

        <article className='post'>

          <h2>EarthBound</h2>

          <img src={earthbound} alt="" />

          <span className='date'>27 de agosto, 2024</span>
          
          <p>EarthBound, conocido como Mother 2 en Japón, fue lanzado originalmente en 1994 y ha mantenido una base de fans leales gracias a su estilo único y su humor peculiar.</p>

          <a href="https://as.com/meristation/noticias/earthbound-cumple-30-anos-una-leyenda-de-super-nintendo-que-sigue-muy-viva-n/" className="blog-btn">Leer más</a>

        </article>

        
      </section>
    </main>
  );
}
export default Blog;