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

  /**
  * @description: End-point cargueInicial
  */
  public generic = {
    url: {
      cargueInicial: EndPoints.urlBase('generic/v1/amy-credito/cargue-inicial'),
      ciudades: EndPoints.urlBase('ciudad/departamento/'),
    }
  };

    /**
    * @description: End-point cargueInicial
    */
    public creacionCredito = {
      url: {
        datosBasicos: EndPoints.urlBase('form/datos-basicos'),
        datosContacto: EndPoints.urlBase('form/datos-contacto'),
        datosLaboral: EndPoints.urlBase('form/datos-laboral'),
        datosDesembolso: EndPoints.urlBase('form/datos-desembolso'),
        datosReferencia: EndPoints.urlBase('form/datos-referencia'),
      }
    };

}