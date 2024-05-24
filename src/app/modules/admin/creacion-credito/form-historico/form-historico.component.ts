import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { datosCreditoGo } from 'app/core/models/credito.types';
import { listado } from 'app/core/models/generic.type';
import { GenericService } from 'app/core/services/generic.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { IoptionTable } from 'app/shared/table/table.component';


@Component({
  selector: 'app-form-historico',
  templateUrl: './form-historico.component.html',
  styleUrls: ['./form-historico.component.scss'],
  providers: [
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
  ],
})
export class FormHistoricoComponent implements OnInit {
  mostrarFormulario: boolean = true;
  registrosGuardados: boolean = false;
  public data1: any = [];
  public encabezados: IoptionTable[] = [
    { name: "item", text: "Item", typeField: 'text' },
    { name: "numeroCredito", text: "Numero Credito", typeField: 'text' },
    { name: "idSimulacion", text: "ID de Simulación", typeField: 'text' },
    { name: "fechaDePago", text: "Fecha de Pago", typeField: 'text' },
    { name: "saldoInicial", text: "Saldo Inicial", typeField: 'text', pipeName: 'currency'},
    { name: "valorInteres", text: "Valor Interes", typeField: 'text', pipeName: 'currency' },
    { name: "saldoCapital", text: "Saldo Capital", typeField: 'text', pipeName: 'currency' },
    { name: "cuotaManejo", text: "Cuota Manejo", typeField: 'text' ,  pipeName: 'currency'},
    { name: "valorSeguro", text: "Valor Seguro", typeField: 'text', pipeName: 'currency' },
    { name: "valorCuota", text: "Valor Cuota", typeField: 'text' , pipeName: 'currency'},
    { name: "saldoFinal", text: "Saldo Final", typeField: 'text', pipeName: 'currency' },
];



  primerForm: FormGroup;
  segundoForm: FormGroup;
  tercerForm: FormGroup;
  departamentos: listado[] = [];
  tipoDocumentos: listado[] = [];
  entidadesBancarias: listado[] = [];
  ciudades: listado[] = [];
  tipoDesembolsos: listado[] = [];
  tipoCuentas: listado[] = [];
  tipoFormulas: listado[] = [];

  constructor(
    private _fb: FormBuilder,
    private _genericService: GenericService,
    private _stepCreacionService: StepCreacionService,
    private store: Store<AppState>,
    private router: Router
  ) {

    this.primerForm = this._fb.group({
      tipoIdentificacion: ['', [Validators.required]],
      identificacion: ['', [Validators.required]],
      primerNombre: ['', [Validators.required]],
      segundoNombre: ['', [Validators.required]],
      primerApellido: ['', [Validators.required]],
      segundoApellido: ['', [Validators.required]],
      nombreCompleto: [''],
    });
    this.segundoForm = this._fb.group({
      correoContacto: ['', [Validators.required, Validators.pattern(
        new RegExp(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,3}))$/))]],
      celularContacto: ['', [Validators.required, Validators.pattern('^[3][0-9]{9}$')]],
      direccionResidenciaContacto: ['', [Validators.required]],
      departamentoResidenciaContacto: ['', [Validators.required]],
      ciudadResidenciaContacto: ['', [Validators.required]],
    });
    this.tercerForm = this._fb.group({
      lineaNegocio: ['1'],
      numeroSolicitudExcel: [0, [Validators.required]],
      fechaCredito: ['', [Validators.required]],
      plazo: [0, [Validators.required]],
      monto: [0, [Validators.required]],
      tipoDesembolso: ['', [Validators.required]],
      tipoCuenta: ['', [Validators.required]],
      numeroCuenta: ['', [Validators.required]],
      diaDePago: [0, [Validators.required]],
      tipoFormula: ['', [Validators.required]],
      periodo: "",
      entidadBancaria: [0, [Validators.required]],
    });

  }


  ngOnInit(): void {

    this.CargueInicial()
  }

  private CargueInicial() {
    this.store.select('cargue').subscribe(({
      departamentos, tipoDocumento, tipoDesembolso, tipoCuenta, tipoFormula }) => {
      if (departamentos != null) { this.departamentos = departamentos; }
      if (tipoDocumento != null) { this.tipoDocumentos = tipoDocumento; }
      if (tipoDesembolso != null) { this.tipoDesembolsos = tipoDesembolso; }
      if (tipoCuenta != null) { this.tipoCuentas = tipoCuenta; }
      if (tipoFormula != null) { this.tipoFormulas = tipoFormula; }
    });
    this._genericService.getEntidadesBancarias().subscribe(resp => {
      this.entidadesBancarias = resp.data;
    })
    this.segundoForm.get('departamentoResidenciaContacto')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        this.segundoForm.controls['ciudadResidenciaContacto'].setValue('');
        this.getMunicipios(id)
      }, 1000)
    );
  }

  private getMunicipios(departamento: any) {
    if (departamento) {
      this._genericService.getMunicipios(departamento).subscribe(resp => {
        this.ciudades = resp.data;
      })
    }
  }

  volverAFormulario() {
    this.router.navigateByUrl('/gestion-credito');
    this.mostrarFormulario = true;
    this.registrosGuardados = false;
  }

  save() {
    this.registrosGuardados = true;
    this.mostrarFormulario = false;
    if (this.primerForm.invalid || this.segundoForm.invalid || this.tercerForm.invalid) {
      this.primerForm.markAllAsTouched();
      this.segundoForm.markAllAsTouched();
      this.tercerForm.markAllAsTouched();
      return;
    }

    let data: datosCreditoGo = { ...this.primerForm.value, ...this.segundoForm.value, ...this.tercerForm.value }
    this._stepCreacionService.postDatosHistorico(data).subscribe((resp:any) => {
      if (resp) {
      this.data1=resp.data;

      }

    })
  }
}
