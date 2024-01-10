import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { listado } from 'app/core/models/generic.type';
import { GenericService } from 'app/core/services/generic.service';
import { DesembolsoService } from 'app/core/services/desembolso.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { LocationStrategy } from '@angular/common';
import { desembolso } from 'app/core/models/credito.types';
import Swal from 'sweetalert2';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { response } from 'app/core/models/response.types';


@Component({
  selector: 'app-form-desembolso',
  templateUrl: './form-desembolso.component.html',
  styleUrls: ['./form-desembolso.component.scss']
})
export class FormDesembolsoComponent implements OnInit {
  form: FormGroup;
  tipoDesembolsos = [];
  public numeroSolicitud: string = this._route.snapshot.paramMap.get('numeroSolitcitud');
  data: any;
  identi: any;
  resultadosFiltrados: any;
  Identi: any;
  datas: any;
  Desembolso: [];
  Cuenta: any;
  infoCredito: any;


  constructor(
    private fb: FormBuilder,
    private _genericService: GenericService,
    private _gestionCreditoService: GestionCreditoService,
    private _route: ActivatedRoute,
    private _desembolsoService: DesembolsoService,
    private _router: Router
  ) {
    this.form = this.fb.group({
      numeroSolicitud: Number(this.numeroSolicitud),
      identificacion: [''],
      nombreCompleto: [''],
      tipoDesembolso: [''],
      diaDePago: [''],
      billeteraMovil: [''],
      estadoCredito: [''],
      valorSolicitado: [''],
      valorCuota: [''],
      simulacion: [''],
      montoAprobado: [''],
      tipoFormula: [''],
      plazo: [''],
      tipoCuenta: [''],
      numeroCuenta: [''],




    });
  }


  ngOnInit(): void {

    this._genericService.getCargeInicial()
      .subscribe((data) => {
        this.datas = data.data;
        this.Desembolso = this.datas.tipoDesembolso;
        this.Cuenta = this.datas.tipoCuenta;
        console.log(this.datas);
      });

    this.buscarInformacionCredito();




  }


  buscarInformacionCredito() {
    this._gestionCreditoService.getStepsInfo(Number(this.numeroSolicitud)).subscribe((resp: response) => {
      this.infoCredito = resp.data
      debugger
      this.form.get('identificacion').setValue(this.infoCredito.stepDatosBasico.identificacion);
      this.form.get('nombreCompleto').setValue(this.infoCredito.stepDatosBasico.primerNombre + "" + this.infoCredito.stepDatosBasico.segundoNombre + "" + this.infoCredito.stepDatosBasico.primerApellido + "" + this.infoCredito.stepDatosBasico.segundoApellido);
      this.form.get('tipoDesembolso').setValue(this.infoCredito.stepDatosDesembolso.tipoDesembolso);
      this.form.get('diaDePago').setValue(this.infoCredito.stepDatosDesembolso.diaDePago);
      this.form.get('billeteraMovil').setValue(this.infoCredito.stepDatosDesembolso.billeteraMovil);
      this.form.get('estadoCredito').setValue('DS');
      this.form.get('valorSolicitado').setValue(this.infoCredito.stepDatosCredito.monto);
      this.form.get('valorCuota').setValue(0);
      this.form.get('simulacion').setValue('SF');
      this.form.get('montoAprobado').setValue(this.infoCredito.stepDatosCredito.monto);
      this.form.get('tipoFormula').setValue('F2');
      this.form.get('plazo').setValue(this.infoCredito.stepDatosCredito.plazo);
      this.form.get('tipoCuenta').setValue(this.infoCredito.stepDatosDesembolso.tipoCuenta);
      this.form.get('numeroCuenta').setValue(this.infoCredito.stepDatosDesembolso.numeroCuenta);
    })
  }


  public save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      alert('El formulario es inválido. Por favor, complete todos los campos correctamente.');
      return;
    }

    if (this.form.value.tipoDesembolso == 'EF') {
      this.form.value.numeroCuenta = "";
      this.form.value.tipoCuenta = "";
      this.form.value.billeteraMovil = "";

    }
    let data = this.form.value;
    data.identificacion = this.resultadosFiltrados?.identificacion;
    data.nombreCompleto = this.resultadosFiltrados?.nombreCompleto;
    data.tipoFormula = this.resultadosFiltrados?.tipoFormula;
    data.simulacion = this.resultadosFiltrados?.simulacion;
    data.estadoCredito = this.resultadosFiltrados?.estadoCredito;
    this._desembolsoService.posCreditoDesmbols(data).subscribe((res) => {
      if (res) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se guardo el desembolso con éxito</strong></p>',
        });
        setTimeout(() => {
          this._router.navigate(['/desembolso']);
        }, 1000);
      }
    })
  }





}
