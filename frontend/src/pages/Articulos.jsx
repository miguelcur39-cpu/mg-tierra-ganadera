
import { useCallback, useEffect, useState } from "react";

const API = "https://mg-tierra-ganadera.onrender.com";

function Articulos() {
  const [articulos, setArticulos] = useState([]);
  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [idfabricante, setIdfabricante] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [idBusqueda, setIdBusqueda] = useState("");

  const obtenerArticulos = useCallback(async () => {
    try {
      const respuesta = await fetch(`${API}/articulos`);
      if (!respuesta.ok) throw new Error("Error al consultar artículos");

      const datos = await respuesta.json();
      setArticulos(datos);
    } catch (error) {
      console.error("Error al consultar artículos:", error);
    }
  }, []);

  const obtenerFabricantes = useCallback(async () => {
    try {
      const respuesta = await fetch(`${API}/fabricantes`);
      if (!respuesta.ok) throw new Error("Error al consultar fabricantes");

      const datos = await respuesta.json();
      setFabricantes(datos);
    } catch (error) {
      console.error("Error al consultar fabricantes:", error);
    }
  }, []);

  useEffect(() => {
  const cargarDatos = async () => {
    await Promise.all([
      obtenerArticulos(),
      obtenerFabricantes()
    ]);
  };

  cargarDatos();
}, [obtenerArticulos, obtenerFabricantes]);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setIdfabricante("");
    setIdEditar(null);
    setIdBusqueda("");
  };

  const guardarArticulo = async (e) => {
    e.preventDefault();

    const articulo = {
      nombre: nombre.trim(),
      precio: Number(precio),
      idfabricante: Number(idfabricante)
    };

    if (!articulo.nombre || !precio || !idfabricante ||
        articulo.precio < 0) {
      alert("Completa todos los campos correctamente");
      return;
    }

    try {
      const respuesta = await fetch(
        idEditar
          ? `${API}/articulos/${idEditar}`
          : `${API}/articulos`,
        {
          method: idEditar ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(articulo)
        }
      );

      if (!respuesta.ok) {
        const detalle = await respuesta.json().catch(() => ({}));
        throw new Error(
          detalle.mensaje || "No se pudo guardar el artículo"
        );
      }

      alert(
        idEditar
          ? "Artículo actualizado correctamente"
          : "Artículo registrado correctamente"
      );

      limpiarFormulario();
      await obtenerArticulos();

    } catch (error) {
      console.error("Error al guardar artículo:", error);
      alert(error.message);
    }
  };

  const buscarArticulo = () => {
    if (!idBusqueda.trim()) {
      alert("Escribe el ID del artículo");
      return;
    }

    const resultado = articulos.find(
      (articulo) =>
        String(articulo.idarticulo) === idBusqueda.trim()
    );

    if (resultado) {
      setNombre(resultado.nombre || "");
      setPrecio(String(resultado.precio));
      setIdfabricante(String(resultado.idfabricante));
      setIdEditar(resultado.idarticulo);

      alert("Artículo encontrado. Ya puedes actualizarlo.");
    } else {
      alert("No se encontró ningún artículo con ese ID");
    }
  };

  const eliminarArticulo = async () => {
    if (!idEditar) {
      alert("Primero busca un artículo para eliminarlo");
      return;
    }

    if (!window.confirm("¿Deseas borrar este artículo?")) return;

    try {
      const respuesta = await fetch(
        `${API}/articulos/${idEditar}`,
        { method: "DELETE" }
      );

      if (!respuesta.ok) {
        const detalle = await respuesta.json().catch(() => ({}));
        throw new Error(
          detalle.mensaje || "No se pudo borrar el artículo"
        );
      }

      alert("Artículo borrado correctamente");
      limpiarFormulario();
      await obtenerArticulos();

    } catch (error) {
      console.error("Error al borrar artículo:", error);
      alert(error.message);
    }
  };

  const obtenerNombreFabricante = (id) => {
    const fabricante = fabricantes.find(
      (item) => String(item.idfabricante) === String(id)
    );

    return fabricante ? fabricante.nombre : "No encontrado";
  };

  return (
    <section
      id="articulos"
      className="min-h-screen scroll-mt-40 p-8 bg-slate-100"
    >
      <h2 className="text-3xl font-bold text-slate-800 mb-6">
        CRUD ARTÍCULOS
      </h2>

      <form
        onSubmit={guardarArticulo}
        className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-2xl"
      >
        <h3 className="text-xl font-bold mb-4">
          {idEditar ? "Editar artículo" : "Registrar artículo"}
        </h3>

        <label className="block mb-2">Nombre del artículo:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          placeholder="Nombre del artículo"
          required
        />

        <label className="block mb-2">Precio:</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          className="w-full border p-2 rounded mb-4"
          placeholder="Precio"
          required
        />

        <label className="block mb-2">Fabricante:</label>
        <select
          value={idfabricante}
          onChange={(e) => setIdfabricante(e.target.value)}
          className="w-full border p-2 rounded mb-5"
          required
        >
          <option value="">Selecciona un fabricante</option>
          {fabricantes.map((fabricante) => (
            <option
              key={fabricante.idfabricante}
              value={fabricante.idfabricante}
            >
              {fabricante.nombre}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          <button
            type="submit"
            className="bg-green-800 hover:bg-green-900 text-white font-bold py-3 px-4 rounded-lg w-full"
          >
            {idEditar ? "Actualizar" : "Guardar"}
          </button>

          <button
            type="button"
            onClick={eliminarArticulo}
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

      <div className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-2xl">
        <h3 className="text-xl font-bold mb-4 text-center">
          Buscar artículo por ID
        </h3>

        <input
          type="number"
          min="1"
          placeholder="Escribe el ID del artículo"
          value={idBusqueda}
          onChange={(e) => setIdBusqueda(e.target.value)}
          className="w-full border p-3 rounded"
        />

        <div className="text-center mt-5">
          <button
            type="button"
            onClick={buscarArticulo}
            className="bg-green-900 hover:bg-green-950 text-white py-3 px-10 rounded-lg font-bold"
          >
            Buscar
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <h3 className="text-xl font-bold mb-4">
          Lista de artículos
        </h3>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-800 text-white">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Nombre</th>
              <th className="p-3 border">Precio</th>
              <th className="p-3 border">Fabricante</th>
            </tr>
          </thead>

          <tbody>
            {articulos.map((articulo) => (
              <tr key={articulo.idarticulo}>
                <td className="p-3 border text-center">
                  {articulo.idarticulo}
                </td>
                <td className="p-3 border">
                  {articulo.nombre}
                </td>
                <td className="p-3 border">
                  ${Number(articulo.precio).toFixed(2)}
                </td>
                <td className="p-3 border">
                  {obtenerNombreFabricante(articulo.idfabricante)}
                </td>
              </tr>
            ))}

            {articulos.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center">
                  No hay artículos registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Articulos;
