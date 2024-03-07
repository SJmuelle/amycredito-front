export interface datosCreditoGo {
    lineaNegocio: string,
    numeroSolicitudExcel: number,
    fechaCredito: string,
    tipoIdentificacion: string,
    identificacion: string,
    primerNombre: string,
    segundoNombre: string,
    primerApellido: string,
    segundoApellido: string,
    nombreCompleto: null,
    correoContacto: string,
    celularContacto: string,
    direccionResidenciaContacto: string,
    ciudadResidenciaContacto: string,
    plazo: number,
    monto: number,
    tipoDesembolso: string,
    tipoCuenta: string,
    numeroCuenta: string,
    diaDePago: number,
    tipoFormula: string,
    periodo: "",
    entidadBancaria: number
  }
  
export interface DatosBasicos {
    numeroSolicitud: String;
    lineaNegocio: 1,
    tipoDocumento: string,
    identificacion: string,
    primerNombre: string,
    segundoNombre: string,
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
    numeroSolicitud: string,
    correoContacto: string,
    telefonoContacto: string,
    celularContacto: string,
    dptoResidenciaContacto: string,
    ciudadResidenciaContacto: string,
    barrioResidenciaContacto: string,
    direccionResidenciaContacto: string,
}

export interface DatosLaboral {
    numeroSolicitud: string,
    salario: string,
    tipoContrato: string,
    motivoPensionado: string,
    ingreso: number,
    egreso: number,
    cargo: string,
    empresa: string,
    valorPension: number,
    valorActividad: number,
    actividadEconomica: string,
    descipcionActividadEconomica: string,
}

export interface DatosCodeudor {
    numeroSolicitud: string,
    identificacion: string,
    primerNombre: string,
    segundoNombre: string,
    primerApellido: string,
    segundoApellido: string,
    fechaNacimiento: string,
    fechaExpedicion: string,
    departamentoExpedicion: string,
    ciudadExpedicion: string,
    departamentoNacimiento: string,
    ciudadNacimiento: string,
    correoContacto: string,
    celularContacto: string,
    telefonoContacto: string,
    dptoResidenciaContacto: string,
    ciudadResidenciaContacto: string,
    barrioResidenciaContacto: string,
    direccionResidenciaContacto: string,
    actividadEconomica: string,
    empresa: string,
    tipoContrato: string,
    cargo: string,
    salario: number,
    descipcionActividadEconomica: string,
}

export interface Referencia {
    idReferencia: number
    numeroSolicitud: string,
    primerNombre: string,
    segundoNombre: string,
    primerApellido: string,
    segundoApellido: string,
    parentesco: string,
    celular: string,
    tipoReferencia: string,
    correoReferencia: string,
}

export interface detalleCredito {
    numeroSolicitud: string,
    plazo: number,
    monto: number,
    cuotaMensual: number,
}

export interface desembolso {
    numeroSolicitud: string,
    tipoDesembolso: string,
    tipoCuenta: string,
    numeroCuenta: string,
    billeteraMovil: string,
    simulacion: string,
    diaDePago: number,
    tipoFormula: string,
}

export interface FormaPago {
    numeroSolicitud: string,
    tarjetaEmbargada: string,
    claveTarjeta: Number,
    tipoCuota: string
}

export interface planPago {
    detallePlanPagoId: Number,
    planPagoId: Number,
    lineaNegocio: Number,
    numeroCredito: Number,
    item: Number,
    fechaDePago: String,
    saldoInicial: Number,
    valorInteres: Number,
    saldoCapital: Number,
    cuotaManejo: Number,
    valorSeguro: Number,
    valorCuota: Number,
    saldoFinal: Number,
    estadoCuota: String,
    valorSaldoCuota: Number,
    valorAbonoCuota: Number,
    fechaPagoCuota: String,
    estadoReg: String,
    usuarioCreacion: String,
    fechaCreacion: String,
    usuarioActualizacion: String,
    fechaActualizacion: String
}
export interface step {
    order: number;
    title: string;
    subtitle: string;
}