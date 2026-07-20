export function validarDni(dni){
    const regexDni = /^\d{8}$/;

    if (!dni || dni.length === 0) {
        return { valido: false, mensaje: "El DNI es obligatorio" };
    }
    if (!regexDni.test(dni)) {
        return { valido: false, mensaje: "El DNI debe tener exactamente 8 dígitos" };
    }
    return { valido: true, mensaje: "" };
}

export function validarNombre(name) {
    if (!name || name.trim().length === 0) {
        return { valido: false, mensaje: "El nombre es obligatorio" };
    }
    return { valido: true, mensaje: "" };
}

export function validarEmail(email){
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || email.length === 0) {
        return { valido: false, mensaje: "El Email es obligatorio" };
    }
    if (!regexEmail.test(email)) {
        return { valido: false, mensaje: "Error formato no valido para el email" };
    }
    return { valido: true, mensaje: "" };
}

export function validarDetalles(productos){
    const existsProduct = productos.some(producto =>producto.idProducto !== null && Number(producto.cantidad) > 0 )
    if (!existsProduct){
        return { valido: false, mensaje: "Debe agregar al menos un producto con cantidad válida" };
    }
    return { valido: true, mensaje: "" };
}

export function validarSeleccion(valor, nombreCampo) {
    if (!valor || valor.trim().length === 0) {
        return { valido: false, mensaje: `El campo ${nombreCampo} es obligatorio` };
    }
    return { valido: true, mensaje: "" };
}

export function validarDireccion(direccion) {
    if (!direccion || direccion.trim().length === 0) {
        return { valido: false, mensaje: "Debe agregar la direccion de entrega" };
    }
    return { valido: true, mensaje: "" };
}

export function validarPedido({ dni, nombre, email, productos, metodoPago, delivery, direccion }){
    const checkDni = validarDni(dni);
    if(!checkDni.valido){
        return checkDni;
    };
    const checkNombre =validarNombre(nombre);
    if(!checkNombre.valido){
        return checkNombre;
    };
    const checkEmail = validarEmail(email);
    if(!checkEmail.valido){
        return checkEmail;
    };
    const checkProductos = validarDetalles(productos);
    if(!checkProductos.valido){
        return checkProductos;
    };
    const checkSeleccion = validarSeleccion(metodoPago,"Metodo de Pago")
    if(!checkSeleccion.valido){
        return checkSeleccion;
    };
    if(delivery){
        const checkDireccion = validarDireccion(direccion)
        if(!checkDireccion.valido){
            return checkDireccion
        };
    };
    return { valido: true, mensaje: "" };
}