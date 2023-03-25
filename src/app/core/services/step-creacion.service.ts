import { Injectable } from '@angular/core';
import { Observable, Subject, map } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';
import { DatosBasicos, DatosContacto, DatosLaboral, Referencia, desembolso } from '../models/credito.types';

@Injectable({
  providedIn: 'root'
})
export class StepCreacionService {

  siguiente:Subject<void>=new Subject();
  formularioValido:Subject<boolean>=new Subject();
  numeroSolitud:Subject<Number>=new Subject();

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }

  
  public get siguiente$() : Observable<void> {
    return this.siguiente.asObservable();
  }
  public get formularioValido$() : Observable<boolean> {
    return this.formularioValido.asObservable();
  }
  public get numeroSolitud$() : Observable<Number> {
    return this.numeroSolitud.asObservable();
  }
  
  


  //POST

  postDatosBasicos(data:DatosBasicos) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosBasicos,data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosContacto(data:DatosContacto) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosContacto,data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosLaboral(data:DatosLaboral) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosLaboral,data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosDesembolso(data:desembolso) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosDesembolso,data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosReferencia(data:Referencia) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosReferencia,data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  //GET
  getStepsInfo(numeroSolicitud:number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.datosReferencia}/${numeroSolicitud}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }


}
