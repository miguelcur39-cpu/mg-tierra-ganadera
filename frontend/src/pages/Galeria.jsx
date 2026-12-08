
function Galeria() {
  const imagenes = [
    {
      nombre: "Alimentos para ganado",
      descripcion: "Alimentación de calidad para el desarrollo del ganado.",
      url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
    },
    {
      nombre: "Trabajo en el campo",
      descripcion: "Conoce nuestras actividades en el sector ganadero.",
      url: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800"
    },
    {
      nombre: "Ganado",
      descripcion: "Cuidado y producción ganadera.",
      url: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800"
    },
    {
      nombre: "Naturaleza y forrajes",
      descripcion: "Recursos naturales para el campo.",
      url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800"
    }
  ];

  return (
    <section
      id="galeria"
      style={{
        padding: "70px 7%",
        background: "#f5f3e9",
        textAlign: "center"
      }}
    >
      <h2 style={{ color: "#24543b", fontSize: "36px" }}>
        Nuestra Galería
      </h2>

      <p style={{ color: "#555", marginBottom: "35px" }}>
        Conoce más sobre MG TIERRA GANADERA y nuestro trabajo en el campo.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "25px",
          maxWidth: "1200px",
          margin: "auto"
        }}
      >
        {imagenes.map((imagen, index) => (
          <div
            key={index}
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              overflow: "hidden",
              boxShadow: "0 5px 15px rgba(0,0,0,0.12)",
              borderBottom: "5px solid #c49a45"
            }}
          >
            <img
              src={imagen.url}
              alt={imagen.nombre}
              style={{
                width: "100%",
                height: "210px",
                objectFit: "cover",
                display: "block"
              }}
            />

            <div style={{ padding: "20px" }}>
              <h3 style={{ color: "#24543b", marginBottom: "10px" }}>
                {imagen.nombre}
              </h3>

              <p style={{ color: "#666", lineHeight: "1.5" }}>
                {imagen.descripcion}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* VIDEO */}
      <div style={{ maxWidth: "950px", margin: "65px auto 0" }}>
        <h2 style={{ color: "#24543b", fontSize: "30px" }}>
          Nuestro Trabajo en el Campo
        </h2>

        <p style={{ color: "#555", margin: "15px 0 25px" }}>
          Conoce más sobre el mundo ganadero a través de nuestro video.
        </p>

        <div
          style={{
            background: "#ffffff",
            padding: "12px",
            borderRadius: "16px",
            boxShadow: "0 5px 18px rgba(0,0,0,0.15)",
            border: "2px solid #c49a45"
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              borderRadius: "10px"
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/Q464vFr7x0c"
              title="Nuestro trabajo en el campo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0
              }}
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Galeria;
