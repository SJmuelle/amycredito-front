import { createAction, props } from "@ngrx/store";
// import { ConfigBasica } from "src/app/models/solicitud de credito.model";

export const cargueInicial = createAction(
    '[solicitud de credito componente] cargueInicial',
    props<{
        entidad: string,
    }>());

export const cargueInicialSuccess = createAction(
    '[solicitud de credito componente] cargue Inicial Success',
    props<{
        departamentos: any[],
        tipoDocumento: any[],
        tipoActividad:any[],
        tipoContrato: any[],
        tipoCuenta: any[],
        tipoFormula:any[],
        tipoCuota: any[],
        tipoDesembolso: any[],
        tipoReferencia: any[],
        tipoTercero:any[]
    }>());

export const cargueInicialError = createAction(
    '[solicitud de credito componente] cargue Inicial Error',
    props<{
        payload: any
    }>());
