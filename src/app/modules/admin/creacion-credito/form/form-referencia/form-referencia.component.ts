import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Referencia } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
import { response } from 'app/core/models/response.types';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { Subscription } from 'rxjs';

@Component({
  selector: 'form-referencia',
  templateUrl: './form-referencia.component.html',
  styleUrls: ['./form-referencia.component.scss']
})
export class FormReferenciaComponent implements OnInit {

  cargueInicial: Subscription;
  tipoReferencia: listado[] = [];
  tipoTercero: listado[] = [];
  listadoReferencia: Referencia[] = [];
  form: FormGroup;
  numeroSolicitud;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder,
    private _stepCreacionService: StepCreacionService,
    private _genericService: GenericService,
  ) {
    this.form = this.fb.group({
      numeroSolicitud: [''],
      primerNombre:['', [Validators.required]],
      segundoNombre:['', [Validators.required]],
      primerApellido:['', [Validators.required]],
      segundoApellido:['', [Validators.required]],
      parentesco:[''],
      celular: ['', [Validators.required, Validators.pattern('^[3][0-9]{9}$')]],
      tipoReferencia:['', [Validators.required]],
      tipoTercero:['', [Validators.required]],
      correoReferencia:['', [Validators.required, Validators.pattern(
        new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,3}))$/))]],
    });
  }

  ngOnInit(): void {
    this.presave()
    this.validacionNumeroSolicitud()
    this.CargueInicial();
  }

  private presave() {
    this._stepCreacionService.saveDatosReferencia$.subscribe(() => {
      
      if (this.listadoReferencia.length > 0) {
        this._stepCreacionService.formularioValido.next(true)
      }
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
      tipoReferencia,tipoTercero }) => {
      if (tipoReferencia != null) { this.tipoReferencia = tipoReferencia; }
      if (tipoTercero != null) { this.tipoTercero = tipoTercero; }
    });
  }
  private llenarSolicitud() {
    if ((this.numeroSolicitud == null) || (this.numeroSolicitud == undefined)) {
      this.numeroSolicitud = "";
      this._stepCreacionService.currentStep.next(1)
    } else {
      this._stepCreacionService.getReferencia(this.numeroSolicitud).subscribe((resp: response) => {
        if (resp) {
          this.listadoReferencia = resp.data;
          this.form.controls['numeroSolicitud'].setValue(this.numeroSolicitud);
        }
      })
    }
  }
  public save(): void {
    
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let data: Referencia = this.form.value;
    data.numeroSolicitud=this.numeroSolicitud;
    this._stepCreacionService.postDatosReferencia(data).subscribe((resp: Response) => {
      if (resp) {
        this.form.reset();
        this.llenarSolicitud()
      }
    })

  }


  public putForm(data: Referencia) {
    this.form.patchValue(data);
    this.delete(data);
  }

  public delete(data: Referencia){
    this._stepCreacionService.deleteReferencia(this.numeroSolicitud,data.idReferencia).subscribe((resp: response) => {
      if (resp) {
        this.listadoReferencia = resp.data;
        this.llenarSolicitud()
      }
    })
  }

}
