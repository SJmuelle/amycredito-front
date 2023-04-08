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
      numeroSolicitud: ['', [Validators.required]],
      salario: [''],
      tipoContrato: [''],
      motivoPensionado: [''],
      ingreso: ['', [Validators.required]],
      egreso: ['', [Validators.required]],
      cargo: [''],
      empresa: [''],
      valorPension: [''],
      valorActividad: [''],
      actividadEconomica: ['', [Validators.required]],
      descipcionActividadEconomica: [''],
    });
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
    this.subcripcionCampos();
  }

  subcripcionCampos() {
    this.form.get('actividadEconomica')?.valueChanges.subscribe((e: string) => {
      switch (e) {
        case 'IN':
          this.form.get('valorActividad')?.setValidators([Validators.required])
          this.form.get('valorActividad')?.enable({ emitEvent: true, onlySelf: true })
          this.form.get('descipcionActividadEconomica')?.setValidators([Validators.required])
          this.form.get('descipcionActividadEconomica')?.enable({ emitEvent: true, onlySelf: true })

          this.form.get('salario')?.setValue('');
          this.form.get('salario')?.setValidators(null)
          this.form.get('salario')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('tipoContrato')?.setValue('');
          this.form.get('tipoContrato')?.setValidators(null)
          this.form.get('tipoContrato')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('motivoPensionado')?.setValue('');
          this.form.get('motivoPensionado')?.setValidators(null)
          this.form.get('motivoPensionado')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('cargo')?.setValue('');
          this.form.get('cargo')?.setValidators(null)
          this.form.get('cargo')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('empresa')?.setValue('');
          this.form.get('empresa')?.setValidators(null)
          this.form.get('empresa')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('valorPension')?.setValue('');
          this.form.get('valorPension')?.setValidators(null)
          this.form.get('valorPension')?.enable({ emitEvent: false, onlySelf: false })
          break;

        case 'PE':
          this.form.get('valorPension')?.setValidators([Validators.required])
          this.form.get('valorPension')?.enable({ emitEvent: true, onlySelf: true })
          this.form.get('motivoPensionado')?.setValidators([Validators.required])
          this.form.get('motivoPensionado')?.enable({ emitEvent: true, onlySelf: true })

          this.form.get('salario')?.setValue('');
          this.form.get('salario')?.setValidators(null)
          this.form.get('salario')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('tipoContrato')?.setValue('');
          this.form.get('tipoContrato')?.setValidators(null)
          this.form.get('tipoContrato')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('descipcionActividadEconomica')?.setValue('');
          this.form.get('descipcionActividadEconomica')?.setValidators(null)
          this.form.get('descipcionActividadEconomica')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('cargo')?.setValue('');
          this.form.get('cargo')?.setValidators(null)
          this.form.get('cargo')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('empresa')?.setValue('');
          this.form.get('empresa')?.setValidators(null)
          this.form.get('empresa')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('valorActividad')?.setValue('');
          this.form.get('valorActividad')?.setValidators(null)
          this.form.get('valorActividad')?.enable({ emitEvent: false, onlySelf: false })
          break;
        case 'EM':

          this.form.get('cargo')?.setValidators([Validators.required])
          this.form.get('cargo')?.enable({ emitEvent: false, onlySelf: false })

          this.form.get('empresa')?.setValidators([Validators.required])
          this.form.get('empresa')?.enable({ emitEvent: false, onlySelf: false })

          this.form.get('salario')?.setValidators([Validators.required])
          this.form.get('salario')?.enable({ emitEvent: false, onlySelf: false })

          this.form.get('tipoContrato')?.setValidators(null)
          this.form.get('tipoContrato')?.enable({ emitEvent: false, onlySelf: false })

          this.form.get('valorPension')?.setValue('');
          this.form.get('valorPension')?.setValidators(null)
          this.form.get('valorPension')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('motivoPensionado')?.setValue('');
          this.form.get('motivoPensionado')?.setValidators(null)
          this.form.get('motivoPensionado')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('descipcionActividadEconomica')?.setValue('');
          this.form.get('descipcionActividadEconomica')?.setValidators(null)
          this.form.get('descipcionActividadEconomica')?.enable({ emitEvent: false, onlySelf: false })
          this.form.get('valorActividad')?.setValue('');
          this.form.get('valorActividad')?.setValidators(null)
          this.form.get('valorActividad')?.enable({ emitEvent: false, onlySelf: false })

          break;

        default:
          break;
      }

    });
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
      tipoActividad, tipoContrato }) => {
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
