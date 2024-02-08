import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DatosCodeudor } from 'app/core/models/credito.types';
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
  selector: 'form-codeudor',
  templateUrl: './form-codeudor.component.html',
  styleUrls: ['./form-codeudor.component.scss']
})
export class FormCodeudorComponent implements OnInit {

  cargueInicial: Subscription;
  ciudadExpedicion: listado[] = [];
  ciudadNacimiento: listado[] = [];
  ciudadesResidencias: listado[] = [];
  form: FormGroup;
  departamentos: listado[] = [];
  ciudades: listado[] = [];
  barrios: listado[] = [];
  tipoDocumentos: listado[] = [];
  numeroSolicitud;
  currentStep: number;
  tipoActividad: listado[] = [];
  tipoContrato: any[];

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService,
    private _genericService: GenericService,
    private _clientesService: ClientesService
  ) {
    this.form = fb.group({

      numeroSolicitud: [''],
      identificacion: ['', [Validators.required, Validators.pattern('^[0-9]{5,10}$')]],
      primerNombre: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      segundoNombre: ['', [Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      primerApellido: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      segundoApellido: ['', [Validators.required]],
      fechaNacimiento: ['', [Validators.required]],
      fechaExpedicion: ['', [Validators.required]],
      departamentoExpedicion: ['', [Validators.required]],
      ciudadExpedicion: ['', [Validators.required]],
      departamentoNacimiento: ['', [Validators.required]],
      ciudadNacimiento: ['', [Validators.required]],
      correoContacto: ['', [Validators.required]],
      celularContacto: ['', [Validators.required]],
      telefonoContacto: ['', [Validators.required]],
      dptoResidenciaContacto: ['', [Validators.required]],
      ciudadResidenciaContacto: ['', [Validators.required]],
      barrioResidenciaContacto: ['', [Validators.required]],
      direccionResidenciaContacto: ['', [Validators.required]],
      actividadEconomica: [''],
      empresa: [''],
      tipoContrato: [''],
      cargo: [''],
      salario: [0],
      descipcionActividadEconomica: ['']
    });
  }

  ngOnInit(): void {
    this._stepCreacionService.currentStep$.subscribe((currentStep) => {
      this.currentStep = currentStep;
    })
    this.presave();
    this.CargueInicial();
    this.llenarSolicitud();
  }

  private llenarSolicitud() {
    this.numeroSolicitud = localStorage.getItem("numeroSolicitud");
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = ""
    } else {
      this._stepCreacionService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          debugger
          this.putForm(resp.data.stepDatosCodeudor);
        }
      })
    }
  }

  private CargueInicial() {
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      departamentos, tipoDocumento,tipoActividad,tipoContrato }) => {
      if (departamentos != null) { this.departamentos = departamentos; }
      if (tipoDocumento != null) { this.tipoDocumentos = tipoDocumento; }
      if (tipoActividad != null) { this.tipoActividad = tipoActividad; }
      if (tipoContrato != null) { this.tipoContrato = tipoContrato; }
    });
    this.form.get('departamentoNacimiento')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        this.form.controls['ciudadNacimiento'].setValue('');
        this.getMunicipios(id, 'ciudadNacimiento')
      }, 1000)
    );
    this.form.get('departamentoExpedicion')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        this.form.controls['ciudadExpedicion'].setValue('');
        this.getMunicipios(id, 'ciudadExpedicion')
      }, 1000)
    );
    this.form.get('dptoResidenciaContacto')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        this.form.controls['ciudadResidenciaContacto'].setValue('');
        this.getMunicipios(id, 'ciudadesResidencias')
      }, 1000)
    );
    this.form.get('ciudadResidenciaContacto')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        this.form.controls['barrioResidenciaContacto'].setValue('');
        this.getBarrios(id)
      }, 500)
    );

  }

  private presave() {
    this._stepCreacionService.saveDatosCodeudor$.subscribe(() => {

      this.save();
    })
  }

  private save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let data: DatosCodeudor = this.form.value;
    data.fechaExpedicion = moment(data.fechaExpedicion).format("YYYY-MM-DD HH:MM:SS")
    data.fechaNacimiento = moment(data.fechaNacimiento).format("YYYY-MM-DD HH:MM:SS")
    data.numeroSolicitud = this.numeroSolicitud;
    this._stepCreacionService.postDatosCodeudor(data).subscribe((resp: response) => {
      if (resp) {
      
        this._stepCreacionService.formularioValido.next(true)
      }
    })
  }

  private putForm(data: DatosCodeudor) {
    this.form.patchValue(data);
    if (data.departamentoNacimiento) {
      this.getMunicipios(data.departamentoNacimiento, 'ciudadNacimiento')
      setTimeout(() => {
        this.form.controls['ciudadNacimiento'].setValue(data.ciudadNacimiento);
      }, 1000);
    }
    if (data.departamentoExpedicion) {
      this.getMunicipios(data.departamentoExpedicion, 'ciudadExpedicion')
      setTimeout(() => {
        this.form.controls['ciudadExpedicion'].setValue(data.ciudadExpedicion);
      }, 1000);
    }
    if (data.departamentoExpedicion) {
      this.getMunicipios(data.departamentoExpedicion, 'ciudadExpedicion')
      setTimeout(() => {
        this.form.controls['ciudadResidenciaContacto'].setValue(data.ciudadExpedicion);
      }, 1000);
    }

    this.form.controls['tipoDocumento'].setValue('CC');

    if (data.fechaExpedicion) {
      this.form.controls['fechaExpedicion'].setValue(moment(data.fechaExpedicion).format("YYYY-MM-DD"));
    }
    if (data.fechaNacimiento) {
      this.form.controls['fechaNacimiento'].setValue(moment(data.fechaNacimiento).format("YYYY-MM-DD"));
    }
  }

  private getMunicipios(departamento: any, selector: string) {
    if (departamento) {
      this._genericService.getMunicipios(departamento).subscribe(resp => {
        this[selector] = resp.data;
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



}

