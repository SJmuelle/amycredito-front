import { Action, createReducer, on, State } from "@ngrx/store"
import { cargueInicial, cargueInicialError, cargueInicialSuccess } from "../actions/cargue.actions"
import { AppState } from "../app.reducer";

export interface CargueState {
    entidad: string | null,
    unidadNegocio: number | null,
    configBasica: any | null,
    tipoCredito: any[] | null,
    tipoServicio: any[] | null,
    tipoCliente: any[] | null,
    convenios: any[] | null,
    ocupaciones: any[] | null,
    departamentos: any[] | null,
    loaded: boolean,
    loading: boolean,
    error: any
}


export const cargueInitialState: CargueState = {
    entidad: null,
    unidadNegocio: null,
    configBasica: null,
    tipoCredito: null,
    tipoServicio: null,
    tipoCliente: null,
    convenios: null,
    ocupaciones: null,
    departamentos: null,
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

    on(cargueInicialSuccess, (state, { departamentos,tipoActividad,tipoContrato,tipoCuenta,tipoCuota,tipoDesembolso,tipoReferencia }) => ({
            ...state,
            loading: false,
            loaded: true,
            departamentos,
            tipoActividad,
            tipoContrato,
            tipoCuenta,
            tipoCuota,
            tipoDesembolso,
            tipoReferencia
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