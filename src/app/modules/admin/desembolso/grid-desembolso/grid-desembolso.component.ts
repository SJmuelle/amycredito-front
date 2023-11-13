import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DesembolsoService } from 'app/core/services/desembolso.service';
import { TableDataFilterService } from 'app/core/services/table-data-filter.service';
import { IoptionTable } from 'app/shared/table/table.component';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-grid-desembolso',
  templateUrl: './grid-desembolso.component.html',
  styleUrls: ['./grid-desembolso.component.scss']
})
export class GridDesembolsoComponent implements OnInit {

  filtrer: any = { nombreCompleto: '' };
  data: any[] = [];
  public encabezados: IoptionTable[] = [
    {
      name: 'Option',
      text: '',
      typeField: 'function',
      callback: (data) => {
        const { numeroSolicitud } = data
        this.gestion(numeroSolicitud)
      },
      iconSGV: 'heroicons_outline:pencil',
    
     
    },
    { name: "numeroSolicitud", text: "Solicitud", typeField: 'text' },
    { name: "identificacion", text: "Identificación", typeField: 'text', pipeName: "document" },
    { name: "nombreCompleto", text: "Cliente", typeField: 'text', pipeName: "titleCase" },
    { name: "plazo", text: "Plazo", typeField: 'text', pipeName: "number" },
    { name: "valorCuota", text: "Valor cuota", typeField: 'text', pipeName: "number" },
    { name: "valorSolicitado", text: "Valor solicitado", typeField: 'text', pipeName: 'currency' },
    { name: "montoAprobado", text: "Monto aprobado", typeField: 'text', pipeName: 'currency' },
   
  ]
  private _unsubscribeAll: Subject<any> = new Subject<any>();
 

  /**
   * Constructor
   */
  constructor(
   private _desembolsoService:DesembolsoService,
   private _router: Router,
   private _tableDataFilterService: TableDataFilterService
  ) {
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Lifecycle hooks
  // -----------------------------------------------------------------------------------------------------

  /**
   * On init
   */
  ngOnInit(): void {
    this._desembolsoService.getCreditosDesmbolso()
      .subscribe((respuesta) => {
        const solicitudesConEstadoDE = respuesta.data.filter((solicitud) => solicitud.estadoCredito === "PD");

        this.data = solicitudesConEstadoDE;
       
        console.log(this.data)
      });




  }



  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  ir(data) {
    
    localStorage.setItem("numeroSolicitud", data.numeroSolicitud);
  }



  private gestion(id) {
    this._router.navigate(['desembolso/formDesembolso/' + id]);

  }

  public search(value): void {
    const filterValue = value.trim().toUpperCase();
    this._tableDataFilterService.sendFilterData(filterValue);
  }

  

  /**
 * On destroy
 */
  ngOnDestroy(): void {
    // Unsubscribe from all subscriptions
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }
}
