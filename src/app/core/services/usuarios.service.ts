import { Injectable } from '@angular/core';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  constructor(
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService
  ) { }


  GuardarUsuario(data) {
    return this._utilityService.postQuery(this._appSettings.usuario.url.postUsuario,data)
      .pipe(map((res: any) => {
        return res;
      }));


   }

   getUsuarios() {
    return this._utilityService.getQuery(`${this._appSettings.usuario.url.getAllUsuarios}`)
      .pipe(map((res: any) => {
        return res;
      }));
    }

      

}
