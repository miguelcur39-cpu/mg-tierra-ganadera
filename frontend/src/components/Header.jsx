import { useState } from "react";

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [menuAdministracion, setMenuAdministracion] = useState(false);

  const cerrarMenu = () => {
    setMenuAbierto(false);
    setMenuAdministracion(false);
  };

  const alternarMenu = () => {
    setMenuAbierto((anterior) => !anterior);
    setMenuAdministracion(false);
  };

  return (
    <header>
      <h1>MG TIERRA GANADERA</h1>

      <button
        type="button"
        className="boton-menu-movil"
        onClick={alternarMenu}
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
      >
        {menuAbierto ? "✕" : "☰"}
      </button>

      <nav
        aria-label="Menú principal"
        className={menuAbierto ? "nav-abierto" : ""}
      >
        <a href="#inicio" onClick={cerrarMenu}>Inicio</a>
        <a href="#nosotros" onClick={cerrarMenu}>Sobre nosotros</a>
        <a href="#mision-vision" onClick={cerrarMenu}>Misión y visión</a>
        <a href="#servicios-productos" onClick={cerrarMenu}>Servicios y productos</a>
        <a href="#clientes" onClick={cerrarMenu}>Clientes y aliados</a>
        <a href="#galeria" onClick={cerrarMenu}>Galería</a>
        <a href="#testimonios" onClick={cerrarMenu}>Testimonios</a>
        <a href="#contacto" onClick={cerrarMenu}>Contacto</a>
        <a href="#redes-sociales" onClick={cerrarMenu}>Redes sociales</a>

        <div className="menu-administracion">
          <button
            type="button"
            onClick={() =>
              setMenuAdministracion((anterior) => !anterior)
            }
            aria-expanded={menuAdministracion}
          >
            Administración ▾
          </button>

          {menuAdministracion && (
            <div className="submenu-administracion">
              <a href="#fabricantes" onClick={cerrarMenu}>
                Fabricantes
              </a>

              <a href="#articulos" onClick={cerrarMenu}>
                Artículos
              </a>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;