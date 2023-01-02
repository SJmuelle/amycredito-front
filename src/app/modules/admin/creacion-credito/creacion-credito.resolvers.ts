import { Injectable } from "@angular/core";
import { Resolve } from "@angular/router";
import { Store } from "@ngrx/store";
import { CargueStateWithApp } from "app/core/store/reducers";
import * as actions from 'app/core/store/actions';


@Injectable({
    providedIn: 'root'
})
export class CargueResolver implements Resolve<any>{

    constructor(
        private store: Store<CargueStateWithApp>,
    ) { }

    resolve() {
        debugger
        this.store.dispatch(actions.cargueInicial({entidad:"holi"}))

    }

}