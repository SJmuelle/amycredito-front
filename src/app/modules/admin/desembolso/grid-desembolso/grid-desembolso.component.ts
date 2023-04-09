import { Component, OnInit } from '@angular/core';
import { DesembolsoService } from 'app/core/services/desembolso.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-grid-desembolso',
  templateUrl: './grid-desembolso.component.html',
  styleUrls: ['./grid-desembolso.component.scss']
})
export class GridDesembolsoComponent implements OnInit {

  filtrer: any = { nombreCompleto: '' };
  data: any[] = [];
  private _unsubscribeAll: Subject<any> = new Subject<any>();

  /**
   * Constructor
   */
  constructor(
   private _desembolsoService:DesembolsoService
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
      .subscribe((data) => {
        this.data = data.data;
        console.log(data)
      });




  }



  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  ir(data) {
    debugger
    localStorage.setItem("numeroSolicitud", data.numeroSolicitud);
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
