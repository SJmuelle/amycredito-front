import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DatosContacto } from 'app/core/models/credito.types';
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
  form: FormGroup;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService
  ) { }

  ngOnInit(): void {
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      departamentos, }) => {
      if (departamentos != null) { this.departamentos = departamentos; }
    });
    this.form = this.fb.group({
      numeroSolicitud:"17",
      correoContacto: ['', [Validators.required]],
      telefonoContacto: ['', [Validators.required]],
      celularContacto: ['', [Validators.required]],
      dptoResidenciaContacto: ['', [Validators.required]],
      ciudadResidenciaContacto: ['', [Validators.required]],
      barrioResidenciaContacto: ['', [Validators.required]],
      direccionResidenciaContacto: ['', [Validators.required]],
    });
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

}
