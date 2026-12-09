
import { useCallback, useEffect, useState } from "react";

const API = "https://mg-tierra-ganadera.onrender.com";

function Fabricantes() {
  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [pais, setPais] = useState("");
  const [fechaFundacion, setFechaFundacion] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [idBusqueda, setIdBusqueda] = useState("");

  const obtenerFabricantes = useCallback(async () => {
    try {
      const respuesta = await fetch(`${API}/fabricantes`);

      if (!respuesta.ok) {
        throw new Error("Error al consultar fabricantes");
      }

      const datos = await respuesta.json();
      setFabricantes(datos);
    } catch (error) {
      console.error("Error al consultar fabricantes:", error);
    }
  }, []);

 useEffect(() => {
  const cargarFabricantes = async () => {
    await obtenerFabricantes();
  };

  cargarFabricantes();
}, [obtenerFabricantes]);

  const limpiarFormulario = () => {
    setNombre("");
    setPais("");
    setFechaFundacion("");
    setIdEditar(null);
    setIdBusqueda("");
  };

  // REGISTRAR O ACTUALIZAR FABRICANTE
  const guardarFabricante = async (e) => {
    e.preventDefault();

    const fabricante = {
      nombre: nombre.trim(),
      pais: pais.trim(),
      fecha_fundacion: fechaFundacion
    };

    if (!fabricante.nombre || !fabricante.pais || !fabricante.fecha_fundacion) {
      alert("Completa todos los campos");
      return;
    }

    try {
      const respuesta = await fetch(
        idEditar
          ? `${API}/fabricantes/${idEditar}`
          : `${API}/fabricantes`,
        {
          method: idEditar ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(fabricante)
        }
      );

      if (!respuesta.ok) {
        let detalle = {};

        try {
          detalle = await respuesta.json();
        } catch {
          detalle = {};
        }

        throw new Error(
          detalle.mensaje || `Error del servidor: ${respuesta.status}`
        );
      }

      alert(
        idEditar
          ? "Fabricante actualizado correctamente"
          : "Fabricante registrado correctamente"
      );

      limpiarFormulario();
      await obtenerFabricantes();

    } catch (error) {
      console.error("Error al guardar fabricante:", error);
      alert(error.message || "Ocurrió un error al guardar el fabricante");
    }
  };

  // BUSCAR FABRICANTE POR ID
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
      setNombre(resultado.nombre || "");
      setPais(resultado.pais || "");

      setFechaFundacion(
        resultado.fecha_fundacion
          ? String(resultado.fecha_fundacion).slice(0, 10)
          : ""
      );

      setIdEditar(resultado.idfabricante);

      alert("Fabricante encontrado. Ahora puedes actualizarlo.");
    } else {
      alert("No se encontró ningún fabricante con ese ID");
    }
  };

  // ELIMINAR FABRICANTE
  const eliminarFabricante = async () => {
    if (!idEditar) {
      alert("Primero busca un fabricante para eliminarlo");
      return;
    }

    if (!window.confirm("¿Deseas borrar este fabricante?")) {
      return;
    }

    try {
      const respuesta = await fetch(
        `${API}/fabricantes/${idEditar}`,
        {
          method: "DELETE"
        }
      );

      if (!respuesta.ok) {
        let detalle = {};

        try {
          detalle = await respuesta.json();
        } catch {
          detalle = {};
        }

        throw new Error(
          detalle.mensaje || `Error del servidor: ${respuesta.status}`
        );
      }

      alert("Fabricante borrado correctamente");

      limpiarFormulario();
      await obtenerFabricantes();

    } catch (error) {
      console.error("Error al eliminar fabricante:", error);
      alert(error.message || "No se pudo eliminar el fabricante");
    }
  };

  return (
    <section
      id="fabricantes"
      className="min-h-screen scroll-mt-40 p-8 bg-slate-100"
    >
      <h2 className="text-3xl font-bold text-slate-800 mb-6">
        CRUD FABRICANTES
      </h2>

      {/* FORMULARIO */}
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
          placeholder="Nombre del fabricante"
          required
        />

        <label className="block mb-2">País:</label>
        <input
          type="text"
          value={pais}
          onChange={(e) => setPais(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          placeholder="País"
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
          <button
            type="submit"
            className="bg-green-800 hover:bg-green-900 text-white font-bold py-3 px-4 rounded-lg w-full"
          >
            {idEditar ? "Actualizar" : "Guardar"}
          </button>

          <button
            type="button"
            onClick={eliminarFabricante}
            disabled={!idEditar}
            className="bg-red-700 hover:bg-red-800 disabled:bg-gray-300 text-white font-bold py-3 px-4 rounded-lg w-full"
          >
            Borrar
          </button>

          <button
            type="button"
            onClick={limpiarFormulario}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg w-full"
          >
            Limpiar
          </button>
        </div>
      </form>

      {/* BUSCAR FABRICANTE */}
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

        <div className="text-center mt-5">
          <button
            type="button"
            onClick={buscarFabricante}
            className="bg-green-900 hover:bg-green-950 text-white py-3 px-10 rounded-lg font-bold"
          >
            Buscar
          </button>
        </div>
      </div>

      {/* TABLA DE FABRICANTES */}
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <h3 className="text-xl font-bold mb-4">
          Lista de fabricantes
        </h3>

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
                <td className="p-3 border text-center">
                  {fabricante.idfabricante}
                </td>

                <td className="p-3 border">
                  {fabricante.nombre}
                </td>

                <td className="p-3 border">
                  {fabricante.pais}
                </td>

                <td className="p-3 border text-center">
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
