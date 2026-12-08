
function Inicio() {
  return (
    <section id="inicio" className="inicio-tienda">
      <div className="inicio-contenido">
        <p className="inicio-subtitulo">
          CALIDAD Y CONFIANZA PARA EL CAMPO
        </p>

        <h2>MG TIERRA GANADERA</h2>

        <h3>Todo lo que tu campo y tu ganado necesitan.</h3>

        <p>
          Somos una tienda dedicada a la venta de alimentos,
          forrajes, ganado y medicamentos veterinarios.
          Trabajamos para ofrecer productos de calidad y
          soluciones para el cuidado de tus animales.
        </p>

        <a href="#servicios-productos" className="boton-inicio">
          CONOCE NUESTROS PRODUCTOS
        </a>

        {/* AUDIO AMBIENTAL */}
        <div className="audio-inicio">
          <h3>Sonidos de la naturaleza</h3>
          <p>
            Disfruta del canto de los pájaros y el ambiente del bosque.
          </p>

          <audio controls preload="none">
            <source
              src="https://sfxmint.com/dl/ambience-forest-55.mp3"
              type="audio/mpeg"
            />
            Tu navegador no admite la reproducción de audio.
          </audio>
        </div>
      </div>
    </section>
  );
}

export default Inicio;
