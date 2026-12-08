
import { useState } from "react";

function Contacto() {
  const [enviando, setEnviando] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState("");

  const enviarMensaje = async (e) => {
    e.preventDefault();

    const formulario = e.currentTarget;
    setEnviando(true);
    setMensajeEstado("");

    try {
      const datos = new FormData(formulario);

      const respuesta = await fetch(
        "https://formspree.io/f/mbgojgwe",
        {
          method: "POST",
          body: datos,
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (respuesta.ok) {
        formulario.reset();

        setMensajeEstado(
          "¡Mensaje enviado correctamente! Gracias por comunicarte con MG TIERRA GANADERA."
        );
      } else {
        setMensajeEstado(
          "No se pudo enviar el mensaje. Revisa tu formulario de Formspree e inténtalo nuevamente."
        );
      }
    } catch (error) {
      console.error("Error al enviar:", error);
      setMensajeEstado(
        "Ocurrió un error de conexión. Inténtalo nuevamente."
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section id="contacto" className="seccion-contacto">
      <h2>Contáctanos</h2>

      <p>
        Estamos para atender tus dudas y conocer tus necesidades.
      </p>

      <form onSubmit={enviarMensaje}>
        <label htmlFor="nombre">Nombre:</label>
        <input
          id="nombre"
          type="text"
          name="nombre"
          placeholder="Escribe tu nombre"
          required
        />

        <label htmlFor="correo">Correo electrónico:</label>
        <input
          id="correo"
          type="email"
          name="email"
          placeholder="ejemplo@correo.com"
          required
        />

        <label htmlFor="mensaje">Mensaje:</label>
        <textarea
          id="mensaje"
          name="mensaje"
          placeholder="Escribe tu mensaje"
          rows="5"
          required
        />

        <button type="submit" disabled={enviando}>
          {enviando ? "Enviando..." : "Enviar mensaje"}
        </button>

        {mensajeEstado && (
          <p role="status" aria-live="polite">
            {mensajeEstado}
          </p>
        )}
      </form>

      {/* UBICACIÓN EN CIUDAD DE MÉXICO */}
      <div className="ubicacion-contacto">
        <h2>Nuestra ubicación</h2>

        <p>
          Encuéntranos en la Ciudad de México.
        </p>

        <iframe
          title="Mapa de Ciudad de México"
          src="https://www.google.com/maps?q=Ciudad+de+Mexico,+CDMX,+Mexico&output=embed"
          width="100%"
          height="350"
          style={{
            border: 0,
            borderRadius: "15px",
            marginTop: "20px"
          }}
          loading="lazy"
          allowFullScreen
        />
      </div>
    </section>
  );
}

export default Contacto;
