
import { routerReducer, RouterReducerState } from '@ngrx/router-store';
import { ActionReducerMap } from '@ngrx/store';
import * as reducers from './reducers';

/**
 * Todos los stores se colocan aca
 */
export interface AppState{

    cargue              : reducers.CargueState,
    router              : RouterReducerState<any>;
}

export const appReducers: ActionReducerMap<AppState> = {

    cargue              : reducers.cargueReducer,

    router              : routerReducer
}