import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { listado } from 'app/core/models/generic.type';
import { GenericService } from 'app/core/services/generic.service';
import { DesembolsoService } from 'app/core/services/desembolso.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { LocationStrategy } from '@angular/common';
import { desembolso } from 'app/core/models/credito.types';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-form-desembolso',
  templateUrl: './form-desembolso.component.html',
  styleUrls: ['./form-desembolso.component.scss']
})
export class FormDesembolsoComponent implements OnInit {

  form: FormGroup;
  tipoDesembolsos = [];
  

  public numeroSolicitud: string = this.route.snapshot.paramMap.get('numeroSolitcitud');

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
    private route: ActivatedRoute,
    private _desembolsoService: DesembolsoService,
    private _router: Router
  ) {
    this.form = this.fb.group({
      numeroSolicitud: parseInt(this.route.snapshot.paramMap.get('numeroSolitcitud')),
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



    this._desembolsoService.getCreditosDesmbolso()
      .subscribe((data) => {
        this.data = data.data;

        this.resultadosFiltrados = this.data.find(item => item.numeroSolicitud == this.numeroSolicitud);
        console.log(this.resultadosFiltrados);
        this.infoCredito = this.resultadosFiltrados;
        this.form.get('identificacion').setValue(this.resultadosFiltrados?.identificacion);
        this.form.get('identificacion').disable();
        this.form.get('nombreCompleto').setValue(this.resultadosFiltrados?.nombreCompleto);
        this.form.get('nombreCompleto').disable();
        this.form.get('diaDePago').setValue(this.resultadosFiltrados?.diaDePago);
        this.form.get('billeteraMovil').setValue(this.resultadosFiltrados?.billeteraMovil);
        this.form.get('tipoFormula').setValue(this.resultadosFiltrados?.tipoFormula);
        this.form.get('estadoCredito').setValue(this.resultadosFiltrados?.estadoCredito);
        const montoAprobadoValue = this.resultadosFiltrados?.valorSolicitado;
        const numericValue = montoAprobadoValue ? Number(montoAprobadoValue) : 0; // Default to 0 if montoAprobadoValue is undefined or null

        this.form.get('valorSolicitado').setValue(numericValue);


        this.form.get('valorCuota').setValue(this.resultadosFiltrados?.valorCuota);


        this.form.get('numeroCuenta').setValue(this.resultadosFiltrados?.numeroCuenta);
        this.form.get('montoAprobado').setValue(this.resultadosFiltrados?.montoAprobado);
        this.form.get('plazo').setValue(this.resultadosFiltrados?.plazo);

        this.form.get('tipoCuenta').setValue(this.resultadosFiltrados?.tipoCuenta);
      });


  }



  public save() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      alert('El formulario es inválido. Por favor, complete todos los campos correctamente.');
      return;
    }

    if(this.form.value.tipoDesembolso=='EF'){
      this.form.value.numeroCuenta="";
      this.form.value.tipoCuenta="";
      this.form.value.billeteraMovil="";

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
