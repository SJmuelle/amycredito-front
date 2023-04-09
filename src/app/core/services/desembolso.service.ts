import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';

@Injectable({
  providedIn: 'root'
})
export class DesembolsoService {

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }

  getCreditosDesmbolso() {
    return this._utilityService.getQuery(`${this._appSettings.getDesembolso.url.getAllCreditosDesembolso}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }
}
