import { useEffect, useState } from "react";
import { getBrands } from "../services/brand";
import { getCategory } from "../services/category";
import { getSuppliers } from "../services/suppliers";
import Select from 'react-select';
import { validarProducto } from "../validations/validaciones_producto";
import { toast } from 'sonner';
import { HiX } from "react-icons/hi";

export default function FormularioProducto({ onClose, onCreate }) {
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    img_url: "",
    initial_stock: "",
    description: "sin descripcion",
    category_ids: [],
    brand_id: null,
    supplier_id: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let valorFinal = value;
    if (name === "price" || name === "initial_stock") {
      valorFinal = value === "" ? "" : Number(value);
    }
    setFormData({ ...formData, [name]: valorFinal });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const check = validarProducto(formData);
    if (!check.valido) {
      toast.error(check.mensaje);
      return;
    }

    try {
      setLoading(true);
      await onCreate(formData);
      toast.success("Producto registrado exitosamente");
      onClose();
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error al registrar producto");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [brandsData, suppliersData, categoriesData] = await Promise.all([
          getBrands(),
          getSuppliers(),
          getCategory()
        ]);
        setBrands(brandsData);
        setSuppliers(suppliersData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error cargando dependencias:", error);
      }
    };
    fetchData();
  }, []);

  const customSelectStyles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: '#f9fafb',
      borderColor: state.isFocused ? '#3b82f6' : '#cbd5e1',
      borderRadius: '0.75rem',
      padding: '2px',
      boxShadow: state.isFocused ? '0 0 0 2px rgba(59, 130, 246, 0.2)' : 'none',
      '&:hover': { borderColor: '#cbd5e1' }
    }),
    placeholder: (base) => ({ ...base, color: '#94a3b8', fontSize: '0.875rem' }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected ? '#3b82f6' : state.isFocused ? '#eff6ff' : 'white',
      color: state.isSelected ? 'white' : '#1e293b',
      fontSize: '0.875rem'
    })
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-gray-100 my-8">
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Nuevo Producto</h3>
            <p className="text-xs text-gray-400">Ingresa los datos generales del producto</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <HiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Nombre</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Ej. Laptop Gamer"
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Precio ($)</label>
              <input 
                type="number" 
                name="price" 
                value={formData.price} 
                onChange={handleChange} 
                placeholder="0.00"
                className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Stock Inicial</label>
              <input 
                type="number" 
                name="initial_stock" 
                value={formData.initial_stock} 
                onChange={handleChange} 
                placeholder="0"
                className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">URL de la Imagen</label>
            <input 
              type="text" 
              name="img_url" 
              value={formData.img_url} 
              onChange={handleChange} 
              placeholder="https://ejemplo.com/imagen.jpg"
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Marca</label>
            <select
              name="brand_id"
              value={formData.brand_id || ""}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all cursor-pointer"
            >
              <option value="">Seleccione marca</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>{brand.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Categorías</label>
            <Select
              isMulti
              styles={customSelectStyles}
              options={categories.map(c => ({ value: c.id, label: c.name }))}
              placeholder="Selecciona categorías..."
              onChange={(seleccionadas) => {
                const ids = seleccionadas.map((s) => s.value);
                setFormData({ ...formData, category_ids: ids });
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Proveedor</label>
            <select
              name="supplier_id"
              value={formData.supplier_id || ""}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50 transition-all cursor-pointer"
            >
              <option value="">Seleccione proveedor</option>
              {suppliers.map((supplier) => (
                <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              disabled={loading} 
              className="px-5 py-2.5 text-sm font-medium text-white rounded-xl bg-linear-to-r from-[#af6ab3] to-[#4968da] hover:opacity-90 transition-opacity shadow-sm disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Registrando..." : "Registrar Producto"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}