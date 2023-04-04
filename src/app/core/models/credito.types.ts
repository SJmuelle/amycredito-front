export interface DatosBasicos {
    numeroSolicitud:String;
    lineaNegocio: 1,
    tipoDocumento: string,
    identificacion: string,
    primerNombre: string,
    SegundoNombre: string,
    primerApellido: string,
    segundoApellido: string,
    fechaNacimiento: string,
    fechaExpedicion: string,
    departamentoNacimiento: string,
    ciudadNacimiento: string,
    departamentoExpedicion: string,
    ciudadExpedicion: string,
}

export interface DatosContacto {
    numeroSolicitud : string,
    correoContacto: string,
    telefonoContacto: string,
    celularContacto: string,
    dptoResidenciaContacto: string,
    ciudadResidenciaContacto: string,
    barrioResidenciaContacto: string,
    direccionResidenciaContacto: string,
}

export interface DatosLaboral {
    numeroSolicitud:string,
    salario:string,
    tipoContrato:string,
    motivoPensionado:string,
    ingreso:number,
    egreso:number,
    cargo:string,
    empresa:string,
    valorPension:number,
    valorActividad:number,
    actividadEconomica:string,
    descipcionActividadEconomica:string,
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
    numeroSolicitud:string,
    plazo: number,
    monto: number,
    cuotaMensual: number,
}

export interface desembolso{
    numeroSolicitud:string,
    tipoDesembolso:string,
    tipoCuenta:string,
    numeroCuenta:string,
    billeteraMovil:string,
    simulacion:string,
    diaDePago:number,
    tipoFormula:string,
}

export interface FormaPago{
    tipoCuota:string,
    cuotasMes:string,
    diaspagos:number[],
    tarjetaEmbargada:string,
    pinTarjeta:number,
}