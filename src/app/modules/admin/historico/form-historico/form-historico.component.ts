import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { response } from 'app/core/models/response.types';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { HistoricoService } from 'app/core/services/historico.service';
import { PagosService } from 'app/core/services/pagos.service';

@Component({
  selector: 'app-form-historico',
  templateUrl: './form-historico.component.html',
  styleUrls: ['./form-historico.component.scss']
})
export class FormHistoricoComponent implements OnInit {
  form: FormGroup;
  infoCredito;
  numeroSolicitud = this._route.snapshot.paramMap.get('numeroSolicitud');
  constructor(

    private _GestionCreditoService: GestionCreditoService,
    private _historicoService: HistoricoService,
    private _pagosService: PagosService,
    private _route: ActivatedRoute,
    private fb: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      numeroSolicitud: [this.numeroSolicitud],
      valorAbono: ['', [Validators.required]],
      observacion: ['', [Validators.required]],
    });
    this.buscarInformacionCredito()
  }

  buscarInformacionCredito() {
    this._historicoService.getDataHistorico().subscribe((resp: response) => {
      this.infoCredito = resp.data.find(item => item.numeroCredito == this.numeroSolicitud);
      console.log(this.infoCredito);
      
    })
  }

}
