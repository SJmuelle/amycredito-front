import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';

@Injectable({
  providedIn: 'root'
})
export class GenericService {

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }

  getCargeInicial() {
    return this._utilityService.getQuery(this._appSettings.generic.url.cargueInicial)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  getMunicipios(departamento) {
    return this._utilityService.getQuery(`${this._appSettings.generic.url.ciudades}${departamento}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }

  getEntidadesBancarias() {
    return this._utilityService.getQuery(`${this._appSettings.generic.url.entidadesBancarias}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }
  getBarrio(ciudad) {
    return this._utilityService.getQuery(`${this._appSettings.generic.url.barrios}${ciudad}`)
      .pipe(map((res: any) => {
        return res;
      }));
  }
}
