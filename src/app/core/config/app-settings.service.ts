import { Injectable } from '@angular/core';
import { EndPoints } from './end-points';

@Injectable({
  providedIn: 'root'
})
export class AppSettingsService {
 /**
   * @description: End-point auth
   */
  public auth = {
    url: {
      inicio: EndPoints.urlBase('private/portal/iniciar-sesion'),
      restorePassword: EndPoints.urlBase('fintracredit/webresources/login/restore_password'),
    }
  };

}