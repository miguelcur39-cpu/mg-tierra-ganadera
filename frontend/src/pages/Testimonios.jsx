
function Testimonios() {
  const opiniones = [
    {
      nombre: "Cliente ganadero",
      mensaje: "Encontré productos para apoyar la alimentación de mi ganado."
    },
    {
      nombre: "Productor del campo",
      mensaje: "La atención y el servicio son importantes para nuestro trabajo."
    },
    {
      nombre: "Cliente de la región",
      mensaje: "Es bueno contar con un negocio dedicado a las necesidades del campo."
    }
  ];

  return (
    <section id="testimonios" className="seccion-testimonios">
      <h2>Lo que opinan nuestros clientes</h2>

      <div className="testimonios-tarjetas">
        {opiniones.map((opinion, index) => (
          <article key={index}>
            <h3>{opinion.nombre}</h3>
            <p>"{opinion.mensaje}"</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonios;
