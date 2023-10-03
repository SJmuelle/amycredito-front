import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { listado } from 'app/core/models/generic.type';
import { GenericService } from 'app/core/services/generic.service';
import { DesembolsoService } from 'app/core/services/desembolso.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';


@Component({
  selector: 'app-form-desembolso',
  templateUrl: './form-desembolso.component.html',
  styleUrls: ['./form-desembolso.component.scss']
})
export class FormDesembolsoComponent implements OnInit {
 
  form: FormGroup;
  tipoDesembolso: listado[] = [];
  public numeroSolicitud: string = this.route.snapshot.paramMap.get('numeroSolitcitud');

  data: any;


  identi: any;
  resultadosFiltrados: any;
  Identi: any;
  datas: any;


  constructor(
    private fb: FormBuilder,
    private _genericService: GenericService,
    private route: ActivatedRoute,
    private _desembolsoService:DesembolsoService
  ) { 
    this.form = this.fb.group({
    
      identificaciones: [''],
      NombreCompletos:[''],
  
      tipoDesembolsos: ['', [Validators.required]],
      
      
 
    });
  }


  ngOnInit(): void {

    this._genericService.getCargeInicial()
    .subscribe((data)=>{
      this.datas=data;
      this.tipoDesembolso = this.datas.tipoDesembolso;
      console.log(this.tipoDesembolso);
  });
   
    this._desembolsoService.getCreditosDesmbolso()
    .subscribe((data) => {
      this.data = data.data;
    
      this.resultadosFiltrados = this.data.find(item => item.numeroSolicitud == this.numeroSolicitud);
   console.log(this.resultadosFiltrados);
    
    this.form.get('identificaciones').setValue(this.resultadosFiltrados?.identificacion);
    this.form.get('identificaciones').disable();
    this.form.get('NombreCompletos').setValue(this.resultadosFiltrados?.nombreCompleto);
    this.form.get('NombreCompletos').disable();
  

   
    });


  }


  

}
