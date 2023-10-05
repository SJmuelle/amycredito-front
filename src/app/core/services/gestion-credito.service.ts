import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';

@Injectable({
  providedIn: 'root'
})
export class GestionCreditoService {

  constructor(private _httpClient: HttpClient,
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService) {
  }

  /**
    * Getter for data
    */
  getData(): Observable<any> {
    return this._utilityService.getQuery(this._appSettings.getCredito.url.getAllCreditos)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  /**
  * Getter for data
  */
  getDataHistorico(): Observable<any> {
    return this._utilityService.getQuery(this._appSettings.getCredito.url.getAllHistico)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  getStepsInfo(numeroSolicitud:number) {
    return this._utilityService.getQuery(`${this._appSettings.getCredito.url.getStepsInfo}/${numeroSolicitud}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }
}
