import { Injectable } from "@angular/core";
import { Resolve } from "@angular/router";
import { Store } from "@ngrx/store";
import { CargueStateWithApp } from "app/core/store/reducers";
import * as actions from 'app/core/store/actions';
import { StepCreacionService } from "app/core/services/step-creacion.service";
import { response } from "app/core/models/response.types";


@Injectable({
    providedIn: 'root'
})
export class CargueResolver implements Resolve<any>{

    constructor(
        private store: Store<CargueStateWithApp>,
        private _stepCreacionService: StepCreacionService
    ) { }

    resolve() {
        this.store.dispatch(actions.cargueInicial({ entidad: "holi" }))
        let lineaNegocio = Number(localStorage.getItem("lineaNegocio"));
        this._stepCreacionService.flujoSteps(lineaNegocio).subscribe((resp: response) => {
            if (resp) {
                this._stepCreacionService.steps.next(resp.data)
            }
        })

    }



}