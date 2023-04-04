import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { FormaPago } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
import { response } from 'app/core/models/response.types';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { Subscription } from 'rxjs';

@Component({
  selector: 'form-forma-pago',
  templateUrl: './form-forma-pago.component.html',
  styleUrls: ['./form-forma-pago.component.scss']
})
export class FormFormaPagoComponent implements OnInit {
  cargueInicial: Subscription;
  tipoCuota: listado[] = [];
  form: FormGroup;
  numeroSolicitud;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService,
    private _genericService: GenericService,
  ) {
    this.form = this.fb.group({
      numeroSolicitud: ['', [Validators.required]],
      tarjetaEmbargada: ['', [Validators.required]],
      claveTarjeta: [''],
      tipoCuota: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
  }

  private presave() {
    this._stepCreacionService.saveDatosPago$.subscribe(() => {
      this.save()
    })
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
      tipoCuota }) => {
      if (tipoCuota != null) { this.tipoCuota = tipoCuota; }
    });
  }
  private llenarSolicitud() {
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.putForm(resp.data.stepDatosFormaDePago);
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
    let data: FormaPago = this.form.value;

    this._stepCreacionService.postDatosPagos(data).subscribe((resp: Response) => {
      if (resp) {
        this._stepCreacionService.formularioValido.next(true)
      }

    })

  }


  private putForm(data: FormaPago) {
    this.form.patchValue(data);
  }

}
