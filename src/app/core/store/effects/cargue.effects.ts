import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from "rxjs";
import { catchError, map, mergeMap } from 'rxjs/operators';

import * as actions from '../actions';
import { GenericService } from "app/core/services/generic.service";

@Injectable()
export class CargueEffects {
  constructor(
    private actions$: Actions,
    private _genericService: GenericService,
  ) { 
     
  }
  cargarParametria$ = createEffect(
    () => this.actions$.pipe(
      ofType(actions.cargueInicial),
      mergeMap(
        (action) => this._genericService.getCargeInicial()
          .pipe(
            map(({ data }) => actions.cargueInicialSuccess({
              departamentos:data.departamentos,
              tipoDocumento:data.tipoDocumento,
              tipoActividad:data.tipoActividad,
              tipoContrato:data.tipoContrato,
              tipoCuenta:data.tipoCuenta,
              tipoCuota:data.tipoCuota,
              tipoFormula:data.tipoFormula,
              tipoDesembolso:data.tipoDesembolso,
              tipoReferencia:data.tipoReferencia,
              tipoTercero:data.tipoTercero,
            })),
            catchError(err => of(actions.cargueInicialError({ payload: err })))
          )
      )
    )
  );


}

