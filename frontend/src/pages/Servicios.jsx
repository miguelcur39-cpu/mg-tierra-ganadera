
function Servicios() {
  const productos = [
    {
      nombre: "Alimentos para ganado",
      descripcion:
        "Alimentos y complementos para apoyar la nutrición y desarrollo de los animales.",
      icono: "🌽"
    },
    {
      nombre: "Forrajes",
      descripcion:
        "Opciones de forraje para la alimentación y cuidado del ganado.",
      icono: "🌾"
    },
    {
      nombre: "Venta de ganado",
      descripcion:
        "Comercialización de ganado para las necesidades de los productores.",
      icono: "🐄"
    },
    {
      nombre: "Medicamentos veterinarios",
      descripcion:
        "Productos veterinarios para apoyar el cuidado y bienestar animal.",
      icono: "🩺"
    }
  ];

  return (
    <section id="servicios-productos" className="seccion-servicios">
      <div className="servicios-contenido">
        <p>NUESTRO CATÁLOGO</p>

        <h2>Servicios y productos</h2>

        <p>
          Encuentra en MG TIERRA GANADERA productos para
          las necesidades de tu actividad ganadera.
        </p>

        <div className="servicios-tarjetas">
          {productos.map((producto, index) => (
            <article key={index}>
              <span>{producto.icono}</span>
              <h3>{producto.nombre}</h3>
              <p>{producto.descripcion}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicios;
