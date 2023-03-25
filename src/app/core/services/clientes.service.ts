import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }

  getInfoCliente(documento:string) {
    return this._utilityService.getQuery(this._appSettings.infoCliente.url.infoCliente+documento)
      .pipe(map((res: any) => {
        return res;
      }));
  }
}
