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
      login: EndPoints.urlBase('auth/v1/token'),
      save: EndPoints.urlBase('usuario/v1/save'),
      DatosUsuario: EndPoints.urlBase('usuario/v1/get-id-login'),
      // restorePassword: EndPoints.urlBase('fintracredit/webresources/login/restore_password'),
    }
  };

  /**
  * @description: End-point cargueInicial
  */
  public generic = {
    url: {
      cargueInicial: EndPoints.urlBase('generic/v1/amy-credito/cargue-inicial'),
      ciudades: EndPoints.urlBase('ciudad/v1/departamento/'),
      barrios: EndPoints.urlBase('barrio/v1/ciudad/'),
      entidadesBancarias: EndPoints.urlBase('entidad-bancaria/v1/all'),
    }
  };

  /**
  * @description: End-point cargueInicial
  * //
  */
  public creacionCredito = {
    url: {
      getLineaNegocios: EndPoints.urlBase('linea-negocio/v1/all'),
      simulador: EndPoints.urlBase('plan-pago/v1/simulador'),
      datosHistorico: EndPoints.urlBase('form/v1/datos-credito-go'),
      datosBasicos: EndPoints.urlBase('form/v1/datos-basicos'),
      datosContacto: EndPoints.urlBase('form/v1/datos-contacto'),
      datosLaboral: EndPoints.urlBase('form/v1/datos-laboral'),
      datosCredito: EndPoints.urlBase('form/v1/datos-credito'),
      datosDesembolso: EndPoints.urlBase('form/v1/datos-desembolso'),
      datosPagos: EndPoints.urlBase('form/v1/datos-forma-pago'),
      datosReferencia: EndPoints.urlBase('form/v1/datos-referencia'),
      datosCodeudor: EndPoints.urlBase('form/v1/datos-codeudor'),
      datosDocumentos: EndPoints.urlBase('documents/v1/subir-archivo'),
      descargable: EndPoints.urlBase('documents/v1/descargar-archivo-llenado'),
      descargarArchivo: EndPoints.urlBase('documents/v1/descargar-archivo'),
      anularArchivo: EndPoints.urlBase('documents/v1/anular-archivo'),
      getStepsInfo: EndPoints.urlBase('form/v1/get-steps-info'),
      getReferencia: EndPoints.urlBase('form/v1/get-referencia'),
      getDocumentos: EndPoints.urlBase('documents/v1/all-credito'),
      getPlanPago: EndPoints.urlBase('plan-pago/v1/get-plan-pago/NS'),
      deleteReferencia: EndPoints.urlBase('form/v1/eliminar-referencia'),
      terminarFormulario: EndPoints.urlBase('form/v1/terminar-proceso-form'),
      stepXrol: EndPoints.urlBase('form/v1/flujo-step-x-rol/'),
      flujoSteps: EndPoints.urlBase('form/v1/flujo-steps/'),
     

    }
  };

  /**
* @description: End-point cargueInicial
* //
*/
  public getCredito = {
    url: {
      getStepsInfo: EndPoints.urlBase('form/v1/get-steps-info'),
      getAllCreditos: EndPoints.urlBase('form/v1/get-all-creditos'),
      getAllHistico: EndPoints.urlBase('form/v1/creditos-excel-all'),
      cardsEstados: EndPoints.urlBase('form/v1/cards-estados'),
      
    }
  };

  /**
* @description: End-point cargueInicial
* //
*/
  public historico = {
    url: {
      getAllHistico: EndPoints.urlBase('form/v1/creditos-excel-all'),
      abonoExcel: EndPoints.urlBase('form/v1/abono-credito-excel'),
    }
  };



  /**
* @description: End-point desembolso
* //
*/
  public desembolso = {
    url: {
      getAllCreditosDesembolso: EndPoints.urlBase('form/v1/get-all-creditos'),
      postDesemlbolso:EndPoints.urlBase('form/v1/desembolso')
    }
  };


  public usuario = {
    url: {
      getAllUsuarios: EndPoints.urlBase('usuario/v1/all'),
      postUsuario:EndPoints.urlBase('usuario/v1/save')
    }
  };

  /**
* @description: End-point cargueInicial
*/
  public infoCliente = {
    url: {
      infoCliente: EndPoints.urlBase('cliente/v1/info-cliente/'),
    }
  };

  /**
* @description: End-point pagos
* //
*/
  public pagos = {
    url: {
      cuotaCredito: EndPoints.urlBase('pagos/v1/cuota-credito'),
      cuotaXpagar: EndPoints.urlBase('plan-pago/v1/get-cuota-por-pagar/'),
      cuotaPagadas: EndPoints.urlBase('plan-pago/v1/get-cuota-pagadas/'),
      clientesMora:EndPoints.urlBase('plan-pago/v1/get-all-cuota-por-pagar'),
    }
  };

    /**
* @description: End-point tasa
* //
*/
public tasaEfectivaAnual = {
  url: {
    getTipoFormula: EndPoints.urlBase('tasa-efectiva-anual/v1/get-tipo-formula'),
    getId: EndPoints.urlBase('wikode/tasa-efectiva-anual/v1/get-id'),
    getTodas: EndPoints.urlBase('tasa-efectiva-anual/v1/all'),
    posSave: EndPoints.urlBase('tasa-efectiva-anual/v1/save'),
    posUpdate: EndPoints.urlBase('tasa-efectiva-anual/v1/update'),
  }
};

    /**
* @description: End-point tasa
* //
*/
public contabilidad = {
  url: {
    saveCuentasSiigo: EndPoints.urlBase('siigo/v1/save'),
    getCuentasSiigo: EndPoints.urlBase('siigo/v1/get-interfaz'),
    getInfo: EndPoints.urlBase('siigo/v1/get-info-integracion'),
  }
};
}