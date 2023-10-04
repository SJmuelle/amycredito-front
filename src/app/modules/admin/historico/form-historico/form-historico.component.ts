import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { PagosService } from 'app/core/services/pagos.service';

@Component({
  selector: 'app-form-historico',
  templateUrl: './form-historico.component.html',
  styleUrls: ['./form-historico.component.scss']
})
export class FormHistoricoComponent implements OnInit {
  form: FormGroup;
  infoCredito;
  numeroSolicitud: number = Number(this._route.snapshot.paramMap.get('numeroSolicitud'));
  constructor(

    private _GestionCreditoService: GestionCreditoService,
    private _pagosService: PagosService,
    private _route: ActivatedRoute,
    private fb: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      numeroSolicitud: [this.numeroSolicitud],
      numeroPlanPago: [''],
      valorTotalPago: ['', [Validators.required]],
      facturasTotales: ['', [Validators.required]]
    });
  }

}
