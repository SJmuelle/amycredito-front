import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DatosContacto } from 'app/core/models/credito.types';
import { response } from 'app/core/models/response.types';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { beforeToday } from 'app/core/utils/validations';
import moment from 'moment';
import { Subscription } from 'rxjs';

@Component({
  selector: 'form-contacto',
  templateUrl: './form-contacto.component.html',
  styleUrls: ['./form-contacto.component.scss']
})
export class FormContactoComponent implements OnInit {
  cargueInicial: Subscription;
  departamentos
  ciudades
  barrios
  form: FormGroup;
  numeroSolicitud;
  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService,
    private _genericService: GenericService,
  ) { }

  ngOnInit(): void {
    this.numeroSolicitud = localStorage.getItem("numeroSolicitud");
    if ( (this.numeroSolicitud == null)||(this.numeroSolicitud == undefined)) {
      this._stepCreacionService.currentStep.next(1)
    }else{
      
    }
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      departamentos, }) => {
      if (departamentos != null) { this.departamentos = departamentos; }
    });
    this.form = this.fb.group({
      numeroSolicitud: this.numeroSolicitud,
      correoContacto: ['', [Validators.required]],
      telefonoContacto: ['', [Validators.required]],
      celularContacto: ['', [Validators.required]],
      dptoResidenciaContacto: ['', [Validators.required]],
      ciudadResidenciaContacto: ['', [Validators.required]],
      barrioResidenciaContacto: ['', [Validators.required]],
      direccionResidenciaContacto: ['', [Validators.required]],
    });
    this.form.get('dptoResidenciaContacto')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        this.form.controls['ciudadResidenciaContacto'].setValue('');
        this.getMunicipios(id)
      }, 1000)
    );
    this.form.get('ciudadResidenciaContacto')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        this.form.controls['barrioResidenciaContacto'].setValue('');
        this.getBarrios(id)
      }, 1000)
    );
  }

  private llenarSolicitud() {
    this.numeroSolicitud = localStorage.getItem("numeroSolicitud");
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.putForm(resp.data.stepDatosBasico);
        }
      })
    }
  }


  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // this.store.dispatch();
    let data: DatosContacto = this.form.value;

    this._stepCreacionService.postDatosContacto(data).subscribe((resp: Response) => {
      if (resp) {

      }

    })

  }

  private getMunicipios(departamento: any) {
    if (departamento) {
      this._genericService.getMunicipios(departamento).subscribe(resp => {
        this.ciudades = resp.data;
      })
    }
  }
  private getBarrios(ciudad: any) {
    if (ciudad) {
      this._genericService.getBarrio(ciudad).subscribe(resp => {
        this.barrios = resp.data;
      })
    }
  }

  private getStepsInfo() {
    this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
      if (resp) {
        this.putForm(resp.data);
      }
    })
  }

  private putForm(data: DatosContacto) {
    this.form.patchValue(data);
    if (data.dptoResidenciaContacto) {
      this.getMunicipios(data.dptoResidenciaContacto)
      setTimeout(() => {
        this.form.controls['ciudadNacimiento'].setValue(data.dptoResidenciaContacto);
      }, 1000);
    }
    if (data.ciudadResidenciaContacto) {
      this.getBarrios(data.ciudadResidenciaContacto)
      setTimeout(() => {
        this.form.controls['ciudadExpedicion'].setValue(data.ciudadResidenciaContacto);
      }, 1000);
    }
  }
}
