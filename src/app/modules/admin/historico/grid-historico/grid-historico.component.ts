import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { TableDataFilterService } from 'app/core/services/table-data-filter.service';
import { IoptionTable } from 'app/shared/table/table.component';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-grid-historico',
  templateUrl: './grid-historico.component.html',
  styleUrls: ['./grid-historico.component.scss']
})
export class GridHistoricoComponent implements OnInit {

  public data: any = [];
  public encabezados: IoptionTable[] = [
    {
      name: 'Option',
      text: '',
      typeField: 'function',
      callback: (data) => {
        const { numeroCredito } = data
        this.gestion(numeroCredito)
      },
      iconSGV: 'heroicons_outline:pencil',
    },
    { name: "numeroCredito", text: "ID", typeField: 'text' },
    { name: "nombreCompleto", text: "Cliente", typeField: 'text', pipeName: 'titleCase' },
    { name: "telefono", text: "Telefono", typeField: 'text' },
    { name: "fecha", text: "Fecha", typeField: 'text', pipeName: 'date' },
    { name: "tiempoProyectado", text: "tiempo proyectado", typeField: 'text' },
    { name: "tiempoTranscurido", text: "tiempo transcurido", typeField: 'text' },
    { name: "valorCredito", text: "Valor crédito", typeField: 'text', pipeName: 'currency' },
    { name: "tasaInteres", text: "Tasa interes", typeField: 'text' },
    { name: "valorInteres", text: "Interes", typeField: 'text', pipeName: 'currency' },
    { name: "valorCuota", text: "Cuota", typeField: 'text', pipeName: 'currency' },
    { name: "valorAbono", text: "Abono", typeField: 'text', pipeName: 'currency' },
    { name: "valorTotal", text: "Total", typeField: 'text', pipeName: 'currency' },
    { name: "valorSaldo", text: "Saldo", typeField: 'text', pipeName: 'currency' },
    { name: "observacion", text: "Oservacion", typeField: 'text' },
  ]
  private _unsubscribeAll: Subject<any> = new Subject<any>();
  /**
   * Constructor
   */
  constructor(
    private _gestionCreditoService: GestionCreditoService,
    private _router: Router,
    private _tableDataFilterService: TableDataFilterService,
  ) {
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Lifecycle hooks
  // -----------------------------------------------------------------------------------------------------

  /**
   * On init
   */
  ngOnInit(): void {
    this._gestionCreditoService.getDataHistorico()
      .subscribe((respuesta) => {
        // Store the data
        this.data = respuesta.data;
      });
  }

  /**
   * On destroy
   */
  ngOnDestroy(): void {
    // Unsubscribe from all subscriptions
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------



  /**
   * Track by function for ngFor loops
   *
   * @param index
   * @param item
   */
  trackByFn(index: number, item: any): any {
    return item.id || index;
  }

  public search(value): void {
    const filterValue = value.trim().toUpperCase();
    this._tableDataFilterService.sendFilterData(filterValue);
  }
  // -----------------------------------------------------------------------------------------------------
  // @ Private methods
  // -----------------------------------------------------------------------------------------------------

  private gestion(id) {
    // const resultadosFiltrados = this.data.find(item => item.numeroSolicitud == id);
    // console.log(resultadosFiltrados);
    // localStorage.setItem("numeroSolicitud", id);
    this._router.navigate(['/pagos/formulario/'+id]);
  }


}
