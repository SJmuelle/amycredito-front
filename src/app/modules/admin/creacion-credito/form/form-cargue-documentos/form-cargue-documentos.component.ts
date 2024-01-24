import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Referencia } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
import { response } from 'app/core/models/response.types';
import { DocumentosService } from 'app/core/services/documentos.service';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'form-cargue-documentos',
  templateUrl: './form-cargue-documentos.component.html',
  styleUrls: ['./form-cargue-documentos.component.scss']
})
export class FormCargueDocumentosComponent implements OnInit {


  cargueInicial: Subscription;
  tipoReferencia: listado[] = [];
  listadoDocuemntos
  numeroSolicitud;

  constructor(
    private store: Store<AppState>,
    private _stepCreacionService: StepCreacionService,
    private _genericService: GenericService,
    private _documentosService: DocumentosService
  ) {
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
  }


  private validacionNumeroSolicitud() {

    this.numeroSolicitud = localStorage.getItem("numeroSolicitud");
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this._stepCreacionService.currentStep.next(1)
    } else {
      this.llenarSolicitud()
    }
  }
  private CargueInicial() {
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      tipoReferencia }) => {
      if (tipoReferencia != null) { this.tipoReferencia = tipoReferencia; }
    });
  }
  private llenarSolicitud() {

    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getDocuments(this.numeroSolicitud, 1).subscribe((resp: response) => {
        if (resp) {
          this.listadoDocuemntos = resp.data;
        }
      })
    }
  }
  public presave(): void {
    this._stepCreacionService.saveDatosDocumento$.subscribe(() => {





      // Iterar a través de cada registro
      for (const registro of this.listadoDocuemntos) {
        // Verificar las condiciones´

        if (registro.requeridoFabrica === 'S' && registro.archivoCargado !== 'S') {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            html: '<p>Todos los documentos obligatorios tienen que ser cargados</p>',
          })
          this._stepCreacionService.formularioValido.next(false) // Si alguna condición no se cumple, retorna falso
        }
      }
      // Si todas las condiciones se cumplen para todos los registros, retorna verdadero
      this._stepCreacionService.formularioValido.next(true)


    })
  }



  descargable(item) {
    this._stepCreacionService.descargable(item.archivoDigitalId, this.numeroSolicitud).subscribe((resp: any) => {
      this._documentosService.downloadPdf(resp.data, 'pagare.pdf')
    })
  }
  descargarArchivo(item) {
    this._stepCreacionService.descargarArchivo(item.archivoSolicitudId, this.numeroSolicitud).subscribe((resp: any) => {
      this._documentosService.downloadPdf(resp.data.base64, resp.data.nombreArchivo + resp.data.nombreArchivo.extensionArchivo)
    })
  }
  deleteArchivo(item) {
    let data = {
      numeroSolicitud: item.numeroSolicitud,
      lineaNegocio: item.lineaNegocioId,
      archivoDigitalId: item.archivoDigitalId,
      archivoSolicitudId: item.archivoSolicitudId
    }
    this._stepCreacionService.anularArchivo(data).subscribe((resp: any) => {
      this.llenarSolicitud();
    })
  }

  subirArchivo(input: any, item: any): void {
    let formulario: {};

    const files = input.target.files;
    if (files && files.length) {
      const fileToRead = files[0];
      const reader = new FileReader();
      reader.readAsDataURL(fileToRead);
      reader.onloadend = () => {
        const file: string | ArrayBuffer | null = reader.result;
        const extension: string = fileToRead.type.split('/')[1];
        const fechaHoy = Date.now();
        if (
          (extension.toLocaleLowerCase() == 'pdf') ||
          (extension.toLocaleLowerCase() == 'jpge') ||
          (extension.toLocaleLowerCase() == 'jpg') ||
          (extension.toLocaleLowerCase() == 'png')
        ) {

          let fileString = file.toString();
          let fileEnvio = fileString.split(',')[1]
          formulario = {
            numeroSolicitud: this.numeroSolicitud,
            archivoDigital: item.archivoDigitalId,
            cartegoriaDigital: item.cartegoriaDigitalId,
            lineaNegocio: item.lineaNegocioId,
            extensionArchivo: extension,
            base64: fileEnvio,
            tipoTercero: item.tipoTercero
          }
          this._stepCreacionService.postDocumentos(formulario).subscribe((resp: any) => {
            this.llenarSolicitud()
          })
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            html: '<p>Solo se permiten archivos <strong>(PDF, JPEG, JPG, PNG).</strong></p>',
          })
        }

      };
    }
  }





}
