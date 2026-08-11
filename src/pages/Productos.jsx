import { use, useState } from 'react';
import Modal from '../components/Modal';
import Table from '../components/Table';
import FormularioProducto from '../components/Formulario_Producto';
import FormularioEditarProducto from '../components/FormularioEditarProducto';
import { crearColumnasProductos } from "../columns/columnsproducts"
import { useProduct } from '../hooks/useProduct';
import { HiPlus } from 'react-icons/hi';
import ModalImcrementarStock from '../components/ModalIncrementarStock';
import { toast } from 'sonner'

export default function Productos() {
    const [modalAbierto, setModalAbierto] = useState(false);
    const { productos, cargando, createProduct, updateProduct, deleteProduct, incrementarStock } = useProduct();
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [productoStock, setProductoStock] = useState(null);

    const handleEditar = (producto) => {
        setProductoSeleccionado(producto);
        setModalAbierto(true);
    }

    const onIncrementar = (producto) => {
        setProductoStock(producto);
    }

    const columnasProductos = crearColumnasProductos(handleEditar, deleteProduct, onIncrementar);

    const closed = () => {
        setModalAbierto(false);
        setProductoSeleccionado(null);
    }
    const closedStock = () => setProductoStock(null)

    const onConfirmar = async (productoId, cantidad) => {
        try {
            await incrementarStock(productoId, cantidad);
            toast.success("Stock actualizado exitosamente");
        } catch (error) {
            toast.error("Error al actualizar stock")
            console.log("Error:", error)
        }
    };

    return (
        <div>
            <div className="flex flex-row justify-between items-center px-6 py-4 mb-2">
                <div>
                    <h3 className="text-3xl font-bold text-gray-800">Productos</h3>
                    <p className="text-sm text-gray-500 mt-1">Gestiona los productos de la tienda</p>
                </div>
                <button
                    onClick={() => setModalAbierto(true)}
                    className="shrink-0 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-sm transition-all duration-200 cursor-pointer"
                >
                    <HiPlus size={18} />
                    Nuevo producto
                </button>
            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">
                <Table columns={columnasProductos} data={productos} />
            </div>

            <Modal
                isOpen={modalAbierto}
                onClose={closed}
                title={productoSeleccionado ? "Editar Producto" : "Registrar Producto"}
            >
                {productoSeleccionado ? <FormularioEditarProducto onClose={closed} onUpdate={updateProduct} producto={productoSeleccionado} ></FormularioEditarProducto> :
                    <FormularioProducto onClose={() => setModalAbierto(false)} onCreate={createProduct}></FormularioProducto>}
            </Modal>
            {productoStock && <ModalImcrementarStock
                onClose={closedStock}
                onConfirmar={onConfirmar}
                producto={productoStock}
            >

            </ModalImcrementarStock>
            }
        </div>
    );
}