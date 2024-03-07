import { Injectable } from '@angular/core';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PagosService {

  constructor( 
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService) 
    { 
    }

    cuotaXpagar(tipo,id) {
      return this._utilityService.getQuery(`${this._appSettings.pagos.url.cuotaXpagar}${tipo}/${id}`)
        .pipe(map((res: any) => {
          return res;
        }));
    }

    cuotaPagadas(tipo,id) {
      return this._utilityService.getQuery(`${this._appSettings.pagos.url.cuotaPagadas}${tipo}/${id}`)
        .pipe(map((res: any) => {
          return res;
        }));
    }

    cuotaCredito(data) {
      return this._utilityService.postQuery(this._appSettings.pagos.url.cuotaCredito,data)
        .pipe(map((res: any) => {
          return res;
        }));
    }
}
