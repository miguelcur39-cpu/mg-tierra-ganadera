
import { useCallback, useEffect, useState } from "react";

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
      const respuesta = await fetch("http://localhost:3001/articulos");
      if (!respuesta.ok) throw new Error("Error al consultar artículos");
      setArticulos(await respuesta.json());
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    let activo = true;

    const cargarDatos = async () => {
      try {
        const [respuestaArticulos, respuestaFabricantes] = await Promise.all([
          fetch("http://localhost:3001/articulos"),
          fetch("http://localhost:3001/fabricantes")
        ]);

        if (!respuestaArticulos.ok || !respuestaFabricantes.ok) {
          throw new Error("No se pudieron cargar los datos");
        }

        const datosArticulos = await respuestaArticulos.json();
        const datosFabricantes = await respuestaFabricantes.json();

        if (activo) {
          setArticulos(datosArticulos);
          setFabricantes(datosFabricantes);
        }
      } catch (error) {
        console.error(error);
      }
    };

    cargarDatos();

    return () => {
      activo = false;
    };
  }, []);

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
      nombre,
      precio: Number(precio),
      idfabricante: Number(idfabricante)
    };

    try {
      const respuesta = await fetch(
        idEditar
          ? `http://localhost:3001/articulos/${idEditar}`
          : "http://localhost:3001/articulos",
        {
          method: idEditar ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(articulo)
        }
      );

      if (!respuesta.ok) throw new Error("No se pudo guardar el artículo");

      alert(
        idEditar
          ? "Artículo actualizado correctamente"
          : "Artículo registrado correctamente"
      );

      limpiarFormulario();
      await obtenerArticulos();
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al guardar el artículo");
    }
  };

  const buscarArticulo = () => {
    if (!idBusqueda.trim()) {
      alert("Escribe el ID del artículo");
      return;
    }

    const resultado = articulos.find(
      (articulo) => String(articulo.idarticulo) === idBusqueda.trim()
    );

    if (resultado) {
      setNombre(resultado.nombre);
      setPrecio(String(resultado.precio));
      setIdfabricante(String(resultado.idfabricante));
      setIdEditar(resultado.idarticulo);
      alert("Artículo encontrado");
    } else {
      setNombre("");
      setPrecio("");
      setIdfabricante("");
      setIdEditar(null);
      alert("No se encontró ningún artículo con ese ID");
    }
  };

  const eliminarArticulo = async () => {
    if (!idEditar) return;

    if (!window.confirm("¿Deseas borrar este artículo?")) return;

    try {
      const respuesta = await fetch(
        `http://localhost:3001/articulos/${idEditar}`,
        { method: "DELETE" }
      );

      if (!respuesta.ok) throw new Error("No se pudo borrar el artículo");

      alert("Artículo borrado correctamente");
      limpiarFormulario();
      await obtenerArticulos();
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al borrar el artículo");
    }
  };

  const obtenerNombreFabricante = (id) => {
    const fabricante = fabricantes.find(
      (item) => String(item.idfabricante) === String(id)
    );

    return fabricante ? fabricante.nombre : "No encontrado";
  };

  return (
    <section id="articulos" className="min-h-screen scroll-mt-40 p-8 bg-slate-100">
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
            <option key={fabricante.idfabricante} value={fabricante.idfabricante}>
              {fabricante.nombre}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          <button type="submit" className="bg-green-800 text-white font-bold py-3 px-4 rounded-lg w-full">
            {idEditar ? "Actualizar" : "Guardar"}
          </button>

          <button
            type="button"
            onClick={eliminarArticulo}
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

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            type="button"
            onClick={buscarArticulo}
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
        <h3 className="text-xl font-bold mb-4">Lista de artículos</h3>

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
                <td className="p-3 border text-center">{articulo.idarticulo}</td>
                <td className="p-3 border">{articulo.nombre}</td>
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
