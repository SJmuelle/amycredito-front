import { Component, Input, OnInit } from '@angular/core';
import { DocumentosService } from 'app/core/services/documentos.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';

@Component({
  selector: 'info-credito',
  templateUrl: './info-credito.component.html',
  styleUrls: ['./info-credito.component.scss']
})
export class InfoCreditoComponent implements OnInit {

  @Input() infoCredito:  any;
  constructor(
    private _stepCreacionService: StepCreacionService,
    private _documentosService: DocumentosService
  ) { }

  ngOnInit(): void {
  }

  descargarArchivo(item) {
    this._stepCreacionService.descargarArchivo(item.archivoSolicitudId, this.infoCredito.numeroSolicitud).subscribe((resp: any) => {
      this._documentosService.downloadPdf(resp.data.base64, resp.data.nombreArchivo + resp.data.nombreArchivo.extensionArchivo)
    })
  }
}
