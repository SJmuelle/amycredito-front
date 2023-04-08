import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DatosContacto } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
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
  departamentos: listado[] = [];
  ciudades: listado[] = [];
  barrios: listado[] = [];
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
      correoContacto: ['', [Validators.required, Validators.pattern(
        new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,3}))$/))]],
      telefonoContacto: [''],
      celularContacto: ['', [Validators.required, Validators.pattern('^[3][0-9]{9}$')]],
      dptoResidenciaContacto: ['', [Validators.required]],
      ciudadResidenciaContacto: ['', [Validators.required]],
      barrioResidenciaContacto: ['', [Validators.required]],
      direccionResidenciaContacto: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
  }

  private presave() {
    this._stepCreacionService.saveDatosContacto$.subscribe(() => {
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
      departamentos, }) => {
      if (departamentos != null) { this.departamentos = departamentos; }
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
      }, 500)
    );
  }
  private llenarSolicitud() {
    debugger
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.putForm(resp.data.stepDatosContacto);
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
    let data: DatosContacto = this.form.value;

    this._stepCreacionService.postDatosContacto(data).subscribe((resp: Response) => {
      if (resp) {
        this._stepCreacionService.formularioValido.next(true)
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
  private putForm(data: DatosContacto) {
    this.form.patchValue(data);
    if (data.dptoResidenciaContacto) {
      this.getMunicipios(data.dptoResidenciaContacto)
      setTimeout(() => {
        this.form.controls['ciudadResidenciaContacto'].setValue(data.ciudadResidenciaContacto);
      }, 1000);
    }
    if (data.ciudadResidenciaContacto) {
      this.getBarrios(data.ciudadResidenciaContacto)
      setTimeout(() => {
        debugger
        this.form.controls['barrioResidenciaContacto'].setValue(data.barrioResidenciaContacto);
      }, 3000);
    }
  }

}
