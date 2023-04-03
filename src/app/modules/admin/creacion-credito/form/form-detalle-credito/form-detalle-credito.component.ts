import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { detalleCredito } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
import { response } from 'app/core/models/response.types';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { Subscription } from 'rxjs';

@Component({
  selector: 'form-detalle-credito',
  templateUrl: './form-detalle-credito.component.html',
  styleUrls: ['./form-detalle-credito.component.scss']
})
export class FormDetalleCreditoComponent implements OnInit {
  cargueInicial: Subscription;
  tipoActividad: listado[] = [];
  form: FormGroup;
  numeroSolicitud;
  tipoContrato: any[];

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService,
    private _genericService: GenericService,
  ) {
    this.form = this.fb.group({
      numeroSolicitud: ['', [Validators.required]],
      plazo: ['', [Validators.required]],
      monto: ['', [Validators.required]],
      cuotaMensual: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
  }

  private presave() {
    this._stepCreacionService.saveDatosCredito$.subscribe(() => {
      this.save()
    })
  }

  private validacionNumeroSolicitud() {
    debugger
    this.numeroSolicitud = localStorage.getItem("numeroSolicitud");
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this._stepCreacionService.currentStep.next(1)
    } else {
      this.llenarSolicitud()
    }
  }
  private CargueInicial() {
    
  }
  private llenarSolicitud() {
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.putForm(resp.data.stepDatosCredito);
          this.form.controls['numeroSolicitud'].setValue(this.numeroSolicitud);
        }
      })
    }
  }
  private save(): void {
    debugger
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // this.store.dispatch();
    let data: detalleCredito = this.form.value;

    this._stepCreacionService.postDatosCredito(data).subscribe((resp: Response) => {
      if (resp) {
        this._stepCreacionService.formularioValido.next(true)
      }

    })

  }


  private putForm(data: detalleCredito) {
    this.form.patchValue(data);
  }

}
