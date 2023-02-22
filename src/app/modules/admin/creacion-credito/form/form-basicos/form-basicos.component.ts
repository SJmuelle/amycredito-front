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

@Component({
  selector: 'form-basicos',
  templateUrl: './form-basicos.component.html',
  styleUrls: ['./form-basicos.component.scss']
})
export class FormBasicosComponent implements OnInit {
  cargueInicial: Subscription;
  departamentos
  ciudadExpedicion
  ciudadNacimiento
  form: FormGroup;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService,
    private _genericService:GenericService
  ) { }

  ngOnInit(): void {
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      departamentos, }) => {
      if (departamentos != null) { this.departamentos = departamentos; }
    });
    this.form = this.fb.group({
      lineaNegocio: "1",
      tipoDocumento: ['', [Validators.required]],
      identificacion: ['', [Validators.required, Validators.pattern('^[0-9]{5,10}$')]],
      primerNombre: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      SegundoNombre: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      primerApellido: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      SegundoApellido: ['', [Validators.required, Validators.pattern('^[a-zA-zÀ-úA-Z \u00f1\u00d1]+$')]],
      fechaNacimiento: ['', [Validators.required, beforeToday]],
      fechaExpedicion: ['', [Validators.required, beforeToday]],
      departamentoNacimiento: ['', [Validators.required]],
      ciudadNacimiento: ['', [Validators.required]],
      departamentoExpedicion: ['', [Validators.required]],
      ciudadExpedicion: ['', [Validators.required]],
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

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // this.store.dispatch();
    let data: DatosBasicos = this.form.value;
    // "2008-09-26 00:00:00",
    data.fechaExpedicion = moment(data.fechaExpedicion).format("YYYY-MM-DD HH:MM:SS")
    data.fechaNacimiento = moment(data.fechaNacimiento).format("YYYY-MM-DD HH:MM:SS")
    //  
    this._stepCreacionService.postDatosBasicos(data).subscribe((resp: Response) => {
      debugger
      if (resp) {

      }
       
    })

  }

  private getMunicipios(departamento: any, selector: string) {
    if (departamento) {
      this._genericService.getMunicipios(departamento).subscribe(resp => {
        this[selector] = resp.data;
      })
    }
  }

}
