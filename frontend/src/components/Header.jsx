
import { useState } from "react";

function Header() {
  const [menuAdministracion, setMenuAdministracion] = useState(false);

  return (
    <header>
     <h1>MG TIERRA GANADERA</h1>

      <nav aria-label="Menú principal">
        <a href="#inicio">Inicio</a>
        <a href="#nosotros">Sobre nosotros</a>
        <a href="#mision-vision">Misión y visión</a>
        <a href="#servicios-productos">Servicios y productos</a>
        <a href="#clientes">Clientes y aliados</a>
        <a href="#galeria">Galería</a>
        <a href="#testimonios">Testimonios</a>
        <a href="#contacto">Contacto</a>
        <a href="#redes-sociales">Redes sociales</a>

        <div className="menu-administracion">
          <button
            type="button"
            onClick={() =>
              setMenuAdministracion(!menuAdministracion)
            }
            aria-expanded={menuAdministracion}
          >
            Administración ▾
          </button>

          {menuAdministracion && (
            <div className="submenu-administracion">
              <a href="#fabricantes">Fabricantes</a>
              <a href="#articulos">Artículos</a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
