import { Action, createReducer, on, State } from "@ngrx/store"
import { cargueInicial, cargueInicialError, cargueInicialSuccess } from "../actions/cargue.actions"
import { AppState } from "../app.reducer";

export interface CargueState {
    tipoDocumento: null | any[]
    departamentos: null | any[]
    tipoActividad: null | any[]
    tipoContrato: null | any[]
    tipoCuenta: null | any[]
    tipoCuota: null | any[]
    tipoFormula: null | any[]
    tipoDesembolso: null | any[]
    tipoReferencia: null | any[]
    tipoTercero: null | any[]
    loaded: boolean,
    loading: boolean,
    error: any
}


export const cargueInitialState: CargueState = {
    tipoDocumento: null,
    departamentos: null,
    tipoActividad: null,
    tipoContrato: null,
    tipoCuenta: null,
    tipoFormula: null,
    tipoCuota: null,
    tipoDesembolso: null,
    tipoReferencia: null,
    tipoTercero:null,
    loaded: false,
    loading: false,
    error: null
}


export interface CargueStateWithApp extends AppState {
    cargue: CargueState
}


const _cargueReducer = createReducer(cargueInitialState,
    on(cargueInicial, (state) => ({
        ...state,
        loading: true,
    })),

    on(cargueInicialSuccess, (state, { tipoDocumento,departamentos, tipoActividad, tipoContrato, tipoCuenta, tipoCuota, tipoDesembolso,tipoFormula, tipoReferencia,tipoTercero }) => ({
        ...state,
        loading: false,
        loaded: true,
        tipoDocumento,
        departamentos,
        tipoActividad,
        tipoContrato,
        tipoCuenta,
        tipoCuota,
        tipoDesembolso,
        tipoFormula,
        tipoReferencia,
        tipoTercero
    })),

    on(cargueInicialError, (state, { payload }) => ({
        ...state,
        loading: false,
        loaded: true,
        error: payload
    }))
);


export function cargueReducer(state: CargueState | undefined, action: Action) {
    return _cargueReducer(state, action);
}