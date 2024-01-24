import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { listado } from 'app/core/models/generic.type';
import { response } from 'app/core/models/response.types';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { PagosService } from 'app/core/services/pagos.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { AppState } from 'app/core/store/app.reducer';
import { IoptionTable } from 'app/shared/table/table.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-simulador',
  templateUrl: './simulador.component.html',
  styleUrls: ['./simulador.component.scss']
})
export class SimuladorComponent implements OnInit {
  cargueInicial: Subscription;
  form: FormGroup;
  tipoFormula: listado[] = [];
  tipoFormulaMostrado: listado[] = [];
  dataSimalador = [];
  cuotasIguales: boolean;
  public encabezados: IoptionTable[] = [
    { name: "item", text: "Item", typeField: 'text', pipeName: "number" },
    { name: "fechaDePago", text: "Fecha de pago", typeField: 'text', pipeName: "date" },
    { name: "saldoInicial", text: "Saldo inicial", typeField: 'text', pipeName: "number" },
    { name: "valorInteres", text: "Valor interes", typeField: 'text', pipeName: "currency" },
    { name: "saldoCapital", text: "Saldo capital", typeField: 'text', pipeName: "currency" },
    { name: "cuotaManejo", text: "Cuota manejo", typeField: 'text', pipeName: "currency" },
    { name: "valorSeguro", text: "Valor seguro", typeField: 'text', pipeName: "currency" },
    { name: "valorCuota", text: "Valor cuota", typeField: 'text', pipeName: "currency" },
    { name: "saldoFinal", text: "Saldo final", typeField: 'text', pipeName: "currency" }
  ]
  mayorCuota: any;
  data: any;
  lineaNegocio: any[]=[];
  constructor(
    private _stepCreacionService: StepCreacionService,
    private _pagosService: PagosService,
    private _route: ActivatedRoute,
    private fb: FormBuilder,
    private _router: Router,
    private store: Store<AppState>,

  ) {
    this.form = this.fb.group({
      simulacion: "SF",
      lineaNegocio: ['', [Validators.required]],
      monto: ['', [Validators.required]],
      plazo: ['', [Validators.required]],
      diaDePago: ['', [Validators.required]],
      tipoFormula: ['', [Validators.required]],
    });

  }

  ngOnInit(): void {
    this.CargueInicial()
    this.form.get('lineaNegocio')?.valueChanges.subscribe(id =>
      setTimeout(() => {
        if(id==1){
          this.tipoFormulaMostrado=[this.tipoFormula[0]]
        }else{
          this.tipoFormulaMostrado=this.tipoFormula
        }

        // const objeto = this.lineaNegocio.find(item => item.id === id);
        // this.form.controls['tipoFormula'].setValue(objeto.tipoFormula);
      
      }, 100)
    );
  }

  simular(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let data = this.form.value;

    this._stepCreacionService.simulador(data).subscribe((resp: response) => {
      if (resp) {
        this.dataSimalador = resp.data
        this.cuotasIguales = this.dataSimalador.every(cuota => cuota.valorCuota === this.dataSimalador[0].valorCuota);
        this.mayorCuota = this.dataSimalador.reduce((mayor, cuota) => (cuota.valorCuota > mayor ? cuota.valorCuota : mayor), 0);
      }
    })
  }

  private CargueInicial() {
    this.cargueInicial = this.cargueInicial = this.store.select('cargue').subscribe(({
      tipoFormula }) => {

      if (tipoFormula != null) { this.tipoFormula = tipoFormula; }
    });

    this._stepCreacionService.getLineaNegocios()
      .subscribe((respuesta) => {
        // Store the data
        this.lineaNegocio = respuesta.data;
      });
  } 

  scrollDown() {
    window.scrollTo(0, document.body.scrollHeight);
  }

  irCredito() {
    localStorage.setItem("lineaNegocio", this.form.value.lineaNegocio);
    localStorage.setItem("simulacion", this.dataSimalador[0].idSimulacion);
    this._router.navigate(['/creacion-credito']);
  }
}
