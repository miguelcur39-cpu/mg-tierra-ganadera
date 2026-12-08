
import { useCallback, useEffect, useState } from "react";

function Fabricantes() {
  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fechaFundacion, setFechaFundacion] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [idBusqueda, setIdBusqueda] = useState("");

  const obtenerFabricantes = useCallback(async () => {
    try {
      const respuesta = await fetch("http://localhost:3001/fabricantes");
      if (!respuesta.ok) throw new Error("Error al consultar fabricantes");
      setFabricantes(await respuesta.json());
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    let activo = true;

    fetch("http://localhost:3001/fabricantes")
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error("Error al consultar fabricantes");
        return respuesta.json();
      })
      .then((datos) => {
        if (activo) setFabricantes(datos);
      })
      .catch((error) => console.error(error));

    return () => {
      activo = false;
    };
  }, []);

  const limpiarFormulario = () => {
    setNombre("");
    setPais("");
    setFechaFundacion("");
    setIdEditar(null);
    setIdBusqueda("");
  };

  const guardarFabricante = async (e) => {
    e.preventDefault();

    const fabricante = {
      nombre,
      pais,
      fecha_fundacion: fechaFundacion
    };

    try {
      const respuesta = await fetch(
        idEditar
          ? `http://localhost:3001/fabricantes/${idEditar}`
          : "http://localhost:3001/fabricantes",
        {
          method: idEditar ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fabricante)
        }
      );

      if (!respuesta.ok) throw new Error("No se pudo guardar");

      alert(
        idEditar
          ? "Fabricante actualizado correctamente"
          : "Fabricante registrado correctamente"
      );

      limpiarFormulario();
      await obtenerFabricantes();
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al guardar el fabricante");
    }
  };

  const buscarFabricante = () => {
    if (!idBusqueda.trim()) {
      alert("Escribe el ID del fabricante");
      return;
    }

    const resultado = fabricantes.find(
      (fabricante) =>
        String(fabricante.idfabricante) === idBusqueda.trim()
    );

    if (resultado) {
      setNombre(resultado.nombre);
      setPais(resultado.pais);
      setFechaFundacion(
        resultado.fecha_fundacion
          ? String(resultado.fecha_fundacion).slice(0, 10)
          : ""
      );
      setIdEditar(resultado.idfabricante);
      alert("Fabricante encontrado");
    } else {
      setNombre("");
      setPais("");
      setFechaFundacion("");
      setIdEditar(null);
      alert("No se encontró ningún fabricante con ese ID");
    }
  };

  const eliminarFabricante = async () => {
    if (!idEditar) return;

    if (!window.confirm("¿Deseas borrar este fabricante?")) return;

    try {
      const respuesta = await fetch(
        `http://localhost:3001/fabricantes/${idEditar}`,
        { method: "DELETE" }
      );

      if (!respuesta.ok) {
        throw new Error("No se pudo borrar el fabricante");
      }

      alert("Fabricante borrado correctamente");
      limpiarFormulario();
      await obtenerFabricantes();
    } catch (error) {
      console.error(error);
      alert("No se pudo borrar. Comprueba si tiene artículos relacionados.");
    }
  };

  return (
    <section id="fabricantes" className="min-h-screen scroll-mt-40 p-8 bg-slate-100">
      <h2 className="text-3xl font-bold text-slate-800 mb-6">
        CRUD FABRICANTES
      </h2>

      <form
        onSubmit={guardarFabricante}
        className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-2xl"
      >
        <h3 className="text-xl font-bold mb-4">
          {idEditar ? "Editar fabricante" : "Registrar fabricante"}
        </h3>

        <label className="block mb-2">Nombre:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          required
        />

        <label className="block mb-2">País:</label>
        <input
          type="text"
          value={pais}
          onChange={(e) => setPais(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          required
        />

        <label className="block mb-2">Fecha de fundación:</label>
        <input
          type="date"
          value={fechaFundacion}
          onChange={(e) => setFechaFundacion(e.target.value)}
          className="w-full border p-2 rounded mb-5"
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          <button type="submit" className="bg-green-800 text-white font-bold py-3 px-4 rounded-lg w-full">
            {idEditar ? "Actualizar" : "Guardar"}
          </button>

          <button
            type="button"
            onClick={eliminarFabricante}
            disabled={!idEditar}
            className="bg-red-700 disabled:bg-gray-300 text-white font-bold py-3 px-4 rounded-lg w-full"
          >
            Borrar
          </button>

          <button type="button" onClick={limpiarFormulario} className="bg-gray-600 text-white font-bold py-3 px-4 rounded-lg w-full">
            Limpiar
          </button>
        </div>
      </form>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-2xl">
        <h3 className="text-xl font-bold mb-4 text-center">
          Buscar fabricante por ID
        </h3>

        <input
          type="number"
          min="1"
          placeholder="Escribe el ID del fabricante"
          value={idBusqueda}
          onChange={(e) => setIdBusqueda(e.target.value)}
          className="w-full border p-3 rounded"
        />

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            type="button"
            onClick={buscarFabricante}
            style={{
              backgroundColor: "#24543b",
              color: "#ffffff",
              padding: "12px 40px",
              borderRadius: "8px",
              border: "none",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              minWidth: "140px",
              boxShadow: "0 3px 6px rgba(0,0,0,0.2)"
            }}
          >
            Buscar
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <h3 className="text-xl font-bold mb-4">Lista de fabricantes</h3>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-800 text-white">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Nombre</th>
              <th className="p-3 border">País</th>
              <th className="p-3 border">Fecha de fundación</th>
            </tr>
          </thead>

          <tbody>
            {fabricantes.map((fabricante) => (
              <tr key={fabricante.idfabricante}>
                <td className="p-3 border text-center">{fabricante.idfabricante}</td>
                <td className="p-3 border">{fabricante.nombre}</td>
                <td className="p-3 border">{fabricante.pais}</td>
                <td className="p-3 border">
                  {fabricante.fecha_fundacion
                    ? String(fabricante.fecha_fundacion).slice(0, 10)
                    : ""}
                </td>
              </tr>
            ))}

            {fabricantes.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center">
                  No hay fabricantes registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Fabricantes;
