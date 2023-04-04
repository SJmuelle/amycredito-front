import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { desembolso } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
import { response } from 'app/core/models/response.types';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { Subscription } from 'rxjs';

@Component({
  selector: 'form-desembolso',
  templateUrl: './form-desembolso.component.html',
  styleUrls: ['./form-desembolso.component.scss']
})
export class FormDesembolsoComponent implements OnInit {

  cargueInicial: Subscription;
  tipoDesembolso: listado[] = [];
  tipoCuenta: listado[] = [];
  tipoFormula: listado[] = [];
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
      tipoDesembolso: ['', [Validators.required]],
      tipoCuenta: [''],
      numeroCuenta: [''],
      billeteraMovil: [''],
      simulacion: ['SF'],
      diaDePago: ['', [Validators.required]],
      tipoFormula: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
  }

  private presave() {
    this._stepCreacionService.saveDatosDesembolso$.subscribe(() => {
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
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      tipoDesembolso,tipoCuenta,tipoFormula }) => {
      if (tipoDesembolso != null) { this.tipoDesembolso = tipoDesembolso; }
      if (tipoCuenta != null) { this.tipoCuenta = tipoCuenta; }
      if (tipoFormula != null) { this.tipoFormula = tipoFormula; }
    });
  }
  private llenarSolicitud() {
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.putForm(resp.data.stepDatosDesembolso);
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
    let data: desembolso = this.form.value;

    this._stepCreacionService.postDatosDesembolso(data).subscribe((resp: Response) => {
      if (resp) {
        this._stepCreacionService.formularioValido.next(true)
      }

    })

  }


  private putForm(data: desembolso) {
    this.form.patchValue(data);
  }


}
