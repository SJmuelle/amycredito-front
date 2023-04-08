import { Component, OnInit } from '@angular/core';
import { planPago } from 'app/core/models/credito.types';
import { response } from 'app/core/models/response.types';
import { StepCreacionService } from 'app/core/services/step-creacion.service';

@Component({
  selector: 'grid-plan-pago',
  templateUrl: './grid-plan-pago.component.html',
  styleUrls: ['./grid-plan-pago.component.scss']
})
export class GridPlanPagoComponent implements OnInit {
  listado:planPago[] = [];
  
  numeroSolicitud;
  constructor(
    private _stepCreacionService: StepCreacionService,
  ) { }

  ngOnInit(): void {
    this.numeroSolicitud = localStorage.getItem("numeroSolicitud");
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = "";
      this._stepCreacionService.currentStep.next(1)
    } else {
      this._stepCreacionService.getPlanPago(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.listado=resp.data;
        }
      })
    }
  }

}
