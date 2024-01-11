import { Injectable } from '@angular/core';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';
import { Observable, map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionService {

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }

  /**
 * Get data getTipoFormula
 */
  getTipoFormula(item) {
    return this._utilityService.getQuery(`${this._appSettings.tasaEfectivaAnual.url.getTipoFormula}/${item}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  /**
* Get data getTipoFormula
*/
  getId(item) {
    return this._utilityService.getQuery(`${this._appSettings.tasaEfectivaAnual.url.getId}/${item}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  /**
* Get data getTodas
*/
  getTodas() {
    return this._utilityService.getQuery(`${this._appSettings.tasaEfectivaAnual.url.getTodas}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  posSave(data) {
    return this._utilityService.postQuery(this._appSettings.tasaEfectivaAnual.url.posSave, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  posUpdate(tasaEfectivaAnual,id) {
    let data={
      "tasaEfectivaAnual": tasaEfectivaAnual
  }
    return this._utilityService.postQuery(`${this._appSettings.tasaEfectivaAnual.url.posUpdate}/${id}`, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

}
