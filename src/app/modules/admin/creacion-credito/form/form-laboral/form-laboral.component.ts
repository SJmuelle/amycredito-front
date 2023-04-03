import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DatosLaboral } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
import { response } from 'app/core/models/response.types';
import { ClientesService } from 'app/core/services/clientes.service';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { beforeToday } from 'app/core/utils/validations';
import moment from 'moment';
import { Subscription } from 'rxjs';

@Component({
  selector: 'form-laboral',
  templateUrl: './form-laboral.component.html',
  styleUrls: ['./form-laboral.component.scss']
})
export class FormLaboralComponent implements OnInit {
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
      numeroSolicitud: [''],
      actividadEcononica: [''],
      empresa: [''],
      tipoContrato: [''],
      salario: [''],
      cargo: [''],
      motivoPension: [''],
      valorPension: [''],
      valorActividad: [''],
      actividadEconomica: [''],
      valorMensualActividad: [''],
      ingresosApartes: [''],
      totalEgresos: [''],
      descipcionActividadEconomica:['']
    });
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
  }

  private presave() {
    this._stepCreacionService.saveDatosLaboral$.subscribe(() => {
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
      tipoActividad,tipoContrato }) => {
      if (tipoActividad != null) { this.tipoActividad = tipoActividad; }
      if (tipoContrato != null) { this.tipoContrato = tipoContrato; }
    });
  }
  private llenarSolicitud() {
    debugger
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.putForm(resp.data.stepDatosLaboral);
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
    let data: DatosLaboral = this.form.value;

    this._stepCreacionService.postDatosLaboral(data).subscribe((resp: Response) => {
      if (resp) {
        this._stepCreacionService.formularioValido.next(true)
      }

    })

  }


  private putForm(data: DatosLaboral) {
    this.form.patchValue(data);
  }

}
