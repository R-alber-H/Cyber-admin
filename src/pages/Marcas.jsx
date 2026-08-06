import { useEffect, useState } from "react"
import { getBrands, crearmarca } from "../services/brand"; 
import { HiPlus } from "react-icons/hi2" ;
import ModalCrear from "../components/ModalCrear"

export default function Marcas() {
  const [marcas, setMarcas] = useState([]);
  const [modalAbierto, setModalAbierto] = useState(false);

 const fetchMarcas = async () => {
     try {
       const data = await getBrands();
       setMarcas(data);
     } catch (error) {
       console.error("Error al cargar las marcas:", error);
     }
   };
 
   useEffect(() => {
     fetchMarcas();
   }, []);
 
   const handleCrearMarca = async (nombre) => {
     try {
       await crearmarca({ name: nombre }); 
       await fetchMarcas(); 
     } catch (error) {
       console.error("Error al crear la marca:", error);
     }
   };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">

      <div className="flex flex-row justify-between items-center mb-6">
        <div>
          <h3 className="text-3xl font-bold text-gray-800">Marcas</h3>
          <p className="text-sm text-gray-500 mt-1">Gestiona las marcas de tus productos</p>
        </div>
        <button
          onClick={() => setModalAbierto(true)}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all duration-200 cursor-pointer"
        >
          <HiPlus size={18} />
          Nueva Marca
        </button>
      </div>

      {marcas.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm">No hay marcas registradas.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {marcas.map((marca) => (
            <div
              key={marca.id || marca._id} 
              className="group relative flex items-center p-4 bg-white rounded-2xl border border-gray-200/60 
                         hover:border-blue-300 hover:shadow-md 
                         transition-all duration-300 cursor-pointer"
            >
              <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <span className="font-bold text-base">
                  {(marca.name || marca.nombre || "C").charAt(0).toUpperCase()}
                </span>
              </div>

              <div className="ml-4 flex-1">
                <h4 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {marca.name || marca.nombre}
                </h4>
                <span className="text-xs text-gray-400">
                  {marca.descripcion || marca.description || "Sin descripción"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <ModalCrear
              isOpen={modalAbierto}
              onClose={() => setModalAbierto(false)}
              onSubmit={handleCrearMarca}
              titulo="Nueva Marca"
            />
    </div>
  )
}