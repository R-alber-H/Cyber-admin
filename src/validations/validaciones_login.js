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

export function validarCodigo(code){
    const regexCode = /^\d{6}$/;

    if (!code || code.length === 0) {
        return { valido: false, mensaje: "Debe Ingresar el codigo de autorizacion" };
    }
    if (!regexCode.test(code)) {
        return { valido: false, mensaje: "El Codigo debe tener exactamente 6 dígitos" };
    }
    return { valido: true, mensaje: "" };
}

