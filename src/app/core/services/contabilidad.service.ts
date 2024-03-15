import { Injectable } from '@angular/core';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';
import { Observable, map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContabilidadService {

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }

  /**
 * Get data saveCuentasSiigo
 */
  saveCuentasSiigo(data) {
    return this._utilityService.postQuery(`${this._appSettings.contabilidad.url.saveCuentasSiigo}`, data)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  /**
  * Get data getInfo
  */
  getInfo(item) {
    return this._utilityService.getQuery(`${this._appSettings.contabilidad.url.getInfo}?tipo=${item}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  /**
  * Get data getTodas
  */
  getCuentasSiigo() {
    return this._utilityService.getQuery(`${this._appSettings.contabilidad.url.getCuentasSiigo}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

}
