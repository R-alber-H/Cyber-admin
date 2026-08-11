
export function validarPrecio(price) {
    if (Number(price) <= 0) {
        return { valido: false, mensaje: "El precio debe ser mayor a 0" };
    }
    return { valido: true, mensaje: "" };
}

export function validarNombre(name) {
    if (!name || name.trim().length === 0) {
        return { valido: false, mensaje: "El nombre es obligatorio" };
    }
    return { valido: true, mensaje: "" };
}

export function validarStock(initial_stock) {
    if (Number(initial_stock) <= 0) {
        return { valido: false, mensaje: "El stock debe ser mayor a 0" };
    }
    return { valido: true, mensaje: "" };
}

export function validarImagenUrl(img_url) {
    if (!img_url || img_url.trim().length === 0) {
        return { valido: false, mensaje: "El url es obligatorio" };
    }
    return { valido: true, mensaje: "" };
}

export function validarSeleccion(valor, nombreCampo) {
    if (!valor || valor.trim().length === 0) {
        return { valido: false, mensaje: `El campo ${nombreCampo} es obligatorio` };
    }
    return { valido: true, mensaje: "" };
}

export function validarCategorias(valor) {
    if (valor.length === 0) {
        return { valido: false, mensaje: "El campo categoria es obligatorio" };
    }
    return { valido: true, mensaje: "" };
}

export function validarProducto(formData) {
    const checkNombre = validarNombre(formData.name);
    if (!checkNombre.valido) {
        return checkNombre;
    }
    const checkPrecio = validarPrecio(formData.price);
    if (!checkPrecio.valido) {
        return checkPrecio;
    }
    const checkStock = validarStock(formData.initial_stock);
    if (!checkStock.valido) {
        return checkStock;
    }
    const checkImg = validarImagenUrl(formData.img_url);
    if (!checkImg.valido) {
        return checkImg;
    }
    const checkMarca = validarSeleccion(formData.brand_id, "marca");
    if (!checkMarca.valido) {
        return checkMarca;
    }
    const checkProveedor = validarSeleccion(formData.supplier_id, "proveedor");
    if (!checkProveedor.valido) {
        return checkProveedor;
    }
    const checkCategorias = validarCategorias(formData.category_ids)
    if (!checkCategorias.valido) {
        return checkCategorias;
    }

    return { valido: true, mensaje: "" };
};
