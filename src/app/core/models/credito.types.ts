export interface DatosBasicos {
    tipoDocumento: string,
    documento: string,
    primerNombre: string,
    SegundoNombre: string,
    primerApellido: string,
    segundoApellido: string,
    fechaNacimiento: string,
    fechaExpedicion: string,
    departamentoNacimiento: string,
    departamentoExpedicion: string,
}

export interface DatosContacto {
    correo: string,
    telefono: string,
    celular: string,
    departamentoResidencia: string,
    MunicipioResidencia: string,
    barrioResidendia: string,
    tipoVia: string,
    via: string,
    nomenclatura: string,
    complementoDireccion: string,
}

export interface DatosLaboral {
    actividadEcononica: string,
    empresa: string,
    tipoEmpresa: string,
    tipoContrato: string,
    salario: number,
    cargo: string,
    motivoPension:string,
    valorPension:number,
    actividadEconomica:string,
    valorMensualActividad:number,
    ingresosApartes:number,
    totalEgresos:string
}

export interface Referencia{
    primerNombre: string,
    SegundoNombre: string,
    primerApellido: string,
    segundoApellido: string,
    celular:string,
    correo:string,
    tipoReferencia:string,
    parentesco:string,
    cuantoTiempoConoce:number
}

export interface detalleCredito{
    plazo: number,
    monto: number,
    cuotasMensual: number,
}

export interface desembolso{
    tipoDesembolso: string,
    tipoCuento: string,
    cuentaAhorro: string,
    numeroCuenta: string,
    numeroBilleteraMovil:string,
}

export interface FormaPago{
    tipoCuota:string,
    cuotasMes:string,
    diaspagos:number[],
    tarjetaEmbargada:string,
    pinTarjeta:number,
}