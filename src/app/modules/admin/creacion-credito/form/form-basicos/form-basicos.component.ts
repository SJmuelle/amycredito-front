import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DatosBasicos } from 'app/core/models/credito.types';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { beforeToday } from 'app/core/utils/validations';
import { Subscription } from 'rxjs';
import moment from 'moment';
import { GenericService } from 'app/core/services/generic.service';
import { ClientesService } from 'app/core/services/clientes.service';
import { response } from 'app/core/models/response.types';
import { listado } from 'app/core/models/generic.type';

@Component({
  selector: 'form-basicos',
  templateUrl: './form-basicos.component.html',
  styleUrls: ['./form-basicos.component.scss']
})
export class FormBasicosComponent implements OnInit {
  cargueInicial: Subscription;
  ciudadExpedicion :listado[] = [];
  ciudadNacimiento:listado[] = [];
  form: FormGroup;
  departamentos: listado[] = [];
  tipoDocumentos: listado[] = [];
  numeroSolicitud;
  currentStep: number;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService,
    private _genericService: GenericService,
    private _clientesService: ClientesService
  ) {
    this.form = fb.group({
      numeroSolicitud: "",
      lineaNegocio: localStorage.getItem("lineaNegocio"),
      idSimulacion: localStorage.getItem("simulacion"),
      tipoDocumento: ['', [Validators.required]],
      identificacion: ['', [Validators.required, Validators.pattern('^[0-9]{5,10}$')]],
      primerNombre: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      segundoNombre: ['', [Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      primerApellido: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      segundoApellido: ['', [Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      fechaNacimiento: ['', [Validators.required, beforeToday]],
      fechaExpedicion: ['', [Validators.required, beforeToday]],
      departamentoNacimiento: ['', [Validators.required]],
      ciudadNacimiento: ['', [Validators.required]],
      departamentoExpedicion: ['', [Validators.required]],
      ciudadExpedicion: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this._stepCreacionService.currentStep$.subscribe((currentStep) => {
      this.currentStep=currentStep;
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
          this.putForm(resp.data.stepDatosBasico);
        }
      })
    }
  }

  private CargueInicial() {
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      departamentos, tipoDocumento, }) => {
      if (departamentos != null) { this.departamentos = departamentos; }
      if (tipoDocumento != null) { this.tipoDocumentos = tipoDocumento; }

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

  }

  private presave() {
    this._stepCreacionService.saveDatosBasicos$.subscribe(() => {
      
       this.save();
    })
  }

  private save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let data: DatosBasicos = this.form.value;
    data.fechaExpedicion = moment(data.fechaExpedicion).format("YYYY-MM-DD HH:MM:SS")
    data.fechaNacimiento = moment(data.fechaNacimiento).format("YYYY-MM-DD HH:MM:SS")
    data.numeroSolicitud=this.numeroSolicitud;
    this._stepCreacionService.postDatosBasicos(data).subscribe((resp: response) => {
      if (resp) {
        localStorage.setItem("numeroSolicitud", resp.data.numeroCredito);
        this._stepCreacionService.formularioValido.next(true)
      }
    })
  }

  private putForm(data: DatosBasicos) {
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

    this.form.controls['tipoDocumento'].setValue('CC');

    if (data.departamentoExpedicion) {
      this.form.controls['fechaExpedicion'].setValue(moment(data.fechaExpedicion).format("YYYY-MM-DD"));
    }
    if (data.departamentoExpedicion) {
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

  public getInfoCliente() {
    let documento = this.form.value.identificacion
    this._clientesService.getInfoCliente(documento).subscribe((resp: response) => {
      if (resp) {
        this.putForm(resp.data);
      }
    })
  }

}
