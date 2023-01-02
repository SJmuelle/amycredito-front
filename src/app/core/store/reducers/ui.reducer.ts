import { Action, createReducer, on } from '@ngrx/store';
import { isLoading, stopLoading } from '../actions'; 

export interface UiState {
    loading: boolean;
}

export const uiInitialState: UiState = {
    loading: false,
}

const _uiReducer = createReducer(uiInitialState,
    on(isLoading, state => ({ ...state, loading: true })),
    on(stopLoading, state => ({ ...state, loading: false })),
);

export function uiReducer(state: UiState | undefined, action: Action) {
    return _uiReducer(state, action);
}