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
    return this._utilityService.getQuery(`${this._appSettings.desembolso.url.getAllCreditosDesembolso}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  posCreditoDesmbols(data){
    return this._utilityService.postQuery(this._appSettings.desembolso.url.postDesemlbolso,data)
    .pipe(map((res:any)=>{
      return res;
    }))
  }

  



}
