import { Component, Input, OnInit } from '@angular/core';
import { ContabilidadService } from 'app/core/services/contabilidad.service';
import { TableDataFilterService } from 'app/core/services/table-data-filter.service';
import { IoptionTable } from 'app/shared/table/table.component';

@Component({
  selector: 'app-movimientos',
  templateUrl: './movimientos.component.html',
  styleUrls: ['./movimientos.component.scss']
})
export class MovimientosComponent implements OnInit {
  @Input() tipo: string;
  public data: any = [];
  public encabezados: IoptionTable[] = [
      // {
      //     name: 'Option',
      //     text: '',
      //     typeField: 'function',
      //     callback: (data) => {
      //         const { numeroSolicitud } = data
      //         this.gestion(numeroSolicitud)
      //     },
      //     iconSGV: 'heroicons_outline:pencil',
      // },
      { name: "nroCredito", text: "Credito", typeField: 'text' },
      { name: "documento", text: "Documento", typeField: 'text', pipeName: "document" },
      { name: "nombreCompleto", text: "Cliente", typeField: 'text', pipeName: "titleCase" },
      { name: "valorDebito", text: "Debito", typeField: 'text', pipeName: "currency" },
      { name: "valorCredito", text: "Credito", typeField: 'text', pipeName: "currency" },
  ]
  constructor( private _serviceContabilidad: ContabilidadService,
    private _tableDataFilterService: TableDataFilterService,) { }

  ngOnInit(): void {
    this._serviceContabilidad.getInfo(this.tipo)
    .subscribe((respuesta) => {
        // Store the data
        this.data = respuesta.data;
    });
  }

  public search(value): void {
    const filterValue = value.trim().toUpperCase();
    this._tableDataFilterService.sendFilterData(filterValue);
  }
}
