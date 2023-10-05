import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';

@Injectable({
  providedIn: 'root'
})
export class HistoricoService {

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }

  getDataHistorico(): Observable<any> {
    return this._utilityService.getQuery(this._appSettings.historico.url.getAllHistico)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  postHistorico(data): Observable<any> {
    return this._utilityService.postQuery(this._appSettings.historico.url.abonoExcel,data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

}
