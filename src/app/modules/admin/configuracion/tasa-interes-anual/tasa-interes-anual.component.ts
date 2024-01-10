import { Component, OnInit } from '@angular/core';
import { ConfiguracionService } from 'app/core/services/configuracion.service';
import { GenericService } from 'app/core/services/generic.service';
import { IoptionTable } from 'app/shared/table/table.component';

@Component({
  selector: 'tasa-interes-anual',
  templateUrl: './tasa-interes-anual.component.html',
  styleUrls: ['./tasa-interes-anual.component.scss']
})
export class TasaInteresAnualComponent implements OnInit {

  formulas=[];
  listado=[];
  public encabezados: IoptionTable[] = [
    { name: "id", text: "Id", typeField: 'text', pipeName: "number" },
    { name: "anno", text: "Año", typeField: 'text', pipeName: "number" },
    { name: "mes", text: "mes", typeField: 'text', pipeName: "number" },
    { name: "tasaEfectivaAnual", text: "Tasa efectiva anual", typeField: 'text', pipeName: "currency" },
    { name: "tasaPorcentaje", text: "Tasa porcentaje", typeField: 'text', pipeName: "currency" },
  ]
  constructor(
    private _genericService: GenericService,
    private _configuracionSErvice:ConfiguracionService
    ) {

  }

  ngOnInit(): void {
    this._genericService.getCargeInicial()
      .subscribe((res) => {
        this.formulas = res.data.tipoFormula;
      });

  }

  buscarTabla(tipoFormula){
    debugger
    this._configuracionSErvice.getTipoFormula(tipoFormula)
    .subscribe((res) => {
      this.listado=res.data
    });
  }

}
