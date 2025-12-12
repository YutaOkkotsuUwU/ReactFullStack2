import React from "react";
import './Footer.css';

import facebook_light from '../../Assets/Facebook_n.png'
import facebook_black from '../../Assets/Facebook_b.png'
import x_light from '../../Assets/X_b.png'
import x_black from '../../Assets/X_w.png'
import discord_light from '../../Assets/Discord_b.png'
import discord_black from '../../Assets/Discord_w.png'
import instagram_light from '../../assets/ig_b.png'
import instagram_black from '../../assets/ig_w.png'

function Footer({ theme }) {

  

  return (
    <footer className="footer">
      
      <p>© 2025 El respaw del vecino. Todos los derechos reservados. Miraflores #2342, Viña del mar, Valparaíso | Teléfono: (32) 123 4567 <a href="/terminos-y-condiciones"><u>Términos y condiciones</u></a>, <a href="/politica-de-privacidad"><u>Política de privacidad</u></a>.</p>
      
      <div className="social_icon">

        <a className="facebook" href="https://www.facebook.com/el.respawn.del.vecino?rdid=U9AbLKujJONwHeVy&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Ez1kjrr3r%2F#">

          <img src={theme === 'dark' ? facebook_black : facebook_light} alt="icon" />

        </a>
        
        <a  className="x"  href="https://x.com/ElRespaw96186">

          <img src={theme === 'dark' ? x_black : x_light} alt="icon" />

        </a>
        
        <a className="discord" href="https://discord.gg/FRUKGYJh">

          <img src={theme === 'dark' ? discord_black : discord_light} alt="icon" />

        </a>

        <a className="instagram" href="https://www.instagram.com/el_respawn_del_vecino/?igsh=MnFlZWZhcm1jMGh3#">

          <img src={theme === 'dark' ? instagram_black : instagram_light} alt="icon" />

        </a>
        
      </div>
      

    </footer>
  );
}

export default Footer;