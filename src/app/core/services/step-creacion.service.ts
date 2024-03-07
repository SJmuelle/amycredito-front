import { Injectable } from '@angular/core';
import { Observable, Subject, map } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';
import { DatosBasicos, DatosCodeudor, DatosContacto, DatosLaboral, FormaPago, Referencia, datosCreditoGo, desembolso, detalleCredito, step } from '../models/credito.types';

@Injectable({
  providedIn: 'root'
})
export class StepCreacionService {

  saveDatosBasicos: Subject<void> = new Subject();
  saveDatosContacto: Subject<void> = new Subject();
  saveDatosLaboral: Subject<void> = new Subject();
  saveDatosCodeudor: Subject<void> = new Subject();
  saveDatosCredito: Subject<void> = new Subject();
  saveDatosPago: Subject<void> = new Subject();
  saveDatosDesembolso: Subject<void> = new Subject();
  saveDatosDocumento: Subject<void> = new Subject();
  saveDatosReferencia: Subject<void> = new Subject();
  formularioValido: Subject<boolean> = new Subject();
  currentStep: Subject<number> = new Subject();
  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }



  public get saveDatosBasicos$(): Observable<void> {
    return this.saveDatosBasicos.asObservable();
  }
  public get saveDatosContacto$(): Observable<void> {
    return this.saveDatosContacto.asObservable();
  }
  public get saveDatosLaboral$(): Observable<void> {
    return this.saveDatosLaboral.asObservable();
  }
  public get saveDatosCodeudor$(): Observable<void> {
    return this.saveDatosCodeudor.asObservable();
  }
  public get saveDatosCredito$(): Observable<void> {
    return this.saveDatosCredito.asObservable();
  }
  public get saveDatosDesembolso$(): Observable<void> {
    return this.saveDatosDesembolso.asObservable();
  }
  public get saveDatosPago$(): Observable<void> {
    return this.saveDatosPago.asObservable();
  }

  public get saveDatosReferencia$(): Observable<void> {
    return this.saveDatosReferencia.asObservable();
  }

  public get saveDatosDocumento$(): Observable<void> {
    return this.saveDatosDocumento.asObservable();
  }



  public get formularioValido$(): Observable<boolean> {
    return this.formularioValido.asObservable();
  }
  public get currentStep$(): Observable<number> {
    return this.currentStep.asObservable();
  }



  //POST
  postDatosHistorico(data: datosCreditoGo) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosHistorico, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosBasicos(data: DatosBasicos) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosBasicos, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosContacto(data: DatosContacto) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosContacto, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosLaboral(data: DatosLaboral) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosLaboral, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }


  postDatosCodeudor(data: DatosCodeudor) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosCodeudor, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosCredito(data: detalleCredito) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosCredito, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosDesembolso(data: desembolso) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosDesembolso, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosPagos(data: FormaPago) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosPagos, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDatosReferencia(data: Referencia) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosReferencia, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postDocumentos(data) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.datosDocumentos, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  descargable(item,numeroSolicitud) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.descargable}/${numeroSolicitud}/${item}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  descargarArchivo(item,numeroSolicitud) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.descargarArchivo}/${numeroSolicitud}/${item}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  anularArchivo(data) {
    return this._utilityService.postQuery(`${this._appSettings.creacionCredito.url.anularArchivo}`,data)
      .pipe(map((res: any) => {
        return res;
      }));
  }


  simulador(data) {
    return this._utilityService.postQuery(this._appSettings.creacionCredito.url.simulador, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  //GET
  getLineaNegocios() {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.getLineaNegocios}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  getStepsInfo(numeroSolicitud: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.getStepsInfo}/${numeroSolicitud}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  getReferencia(numeroSolicitud: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.getReferencia}/${numeroSolicitud}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  deleteReferencia(numeroSolicitud: number, idReferencia: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.deleteReferencia}/${numeroSolicitud}/${idReferencia}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  getPlanPago(numeroSolicitud: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.getPlanPago}/${numeroSolicitud}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  getDocuments(numeroSolicitud: number, unidadNegocio: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.getDocumentos}/${unidadNegocio}/${numeroSolicitud}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  stepXrol(step: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.stepXrol}/${step}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  terminarFormulario(numeroSolicitud: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.terminarFormulario}/${numeroSolicitud}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  flujoSteps(lineaNegocio: number) {
    return this._utilityService.getQuery(`${this._appSettings.creacionCredito.url.flujoSteps}${lineaNegocio}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }
}
