import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { response } from 'app/core/models/response.types';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { PagosService } from 'app/core/services/pagos.service';
import { id } from 'date-fns/locale';
import Swal from 'sweetalert2';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-form-pagos',
  templateUrl: './form-pagos.component.html',
  styleUrls: ['./form-pagos.component.scss']
})
export class FormPagosComponent implements OnInit {

  numeroSolicitud: number = Number(this._route.snapshot.paramMap.get('numeroSolicitud'));
  infoCredito: any;
  panelOpenState = false;
  cuotas: any;
  form: FormGroup;
  cuotasApagar: any = [];
  totalValor: number = 0;
  constructor(
    private _GestionCreditoService: GestionCreditoService,
    private _pagosService: PagosService,
    private _route: ActivatedRoute,
    private fb: FormBuilder,
    private _router: Router,

  ) {
    this.form = this.fb.group({
      numeroSolicitud: [this.numeroSolicitud],
      numeroPlanPago: [''],
      valorTotalPago: ['', [Validators.required]],
      facturasTotales: ['', [Validators.required]]
    });
    this.form.get('facturasTotales').disable();
  }

  ngOnInit(): void {
    this.buscarInformacionCredito();
    this.cuotaXpagar();
  }

  buscarInformacionCredito() {
    this._GestionCreditoService.getStepsInfo(this.numeroSolicitud).subscribe((resp: response) => {
      this.infoCredito = resp.data
    })
  }

  cuotaXpagar() {
    this._pagosService.cuotaXpagar("ns", this.numeroSolicitud).subscribe((resp: response) => {
      this.form.get('numeroSolicitud').setValue(resp.data[0].numeroSolicitud);
      this.form.get('numeroPlanPago').setValue(resp.data[0].planPagoId);

      this.cuotas = resp.data
    })
  }

  onChangeCheckbox(event: any, cuota) {
    let cuotaSelecionada = {
      "numeroItemPlanPago": cuota.detallePlanPagoId,
      "valorPago": cuota.valorSaldoCuota
    }

    if (event.checked) {
      this.totalValor += Number(cuota.valorSaldoCuota)
      this.cuotasApagar.push(cuotaSelecionada
      )
    } else {
      this.totalValor = this.totalValor - Number(cuota.valorSaldoCuota)
      this.cuotasApagar = this.cuotasApagar.filter((elemento) => elemento.numeroItemPlanPago !== cuotaSelecionada.numeroItemPlanPago);
    }

    console.log(this.cuotasApagar);
    this.form.get('valorTotalPago').setValue(this.totalValor);
    this.form.get('facturasTotales').setValue(this.cuotasApagar.length);

  }


  public save(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let data = this.form.value;
    data.detalle = this.cuotasApagar;
    delete data.facturasTotales
    this._pagosService.cuotaCredito(data).subscribe((resp: Response) => {
      if (resp) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se guardo el pago con exito</strong></p>',
        })
        setTimeout(() => {
          this._router.navigate(['/pagos']);

        }, 1000);
      }
    })

  }


  descargarExcel() {
    // Aquí debes crear un objeto que represente tus datos en formato de hoja de cálculo
    const datosParaExcel = this.cuotas.map(cuota => ({
      'Fecha pago': cuota.FechaPago,
      'Item plan pago': cuota.itemPlanPago,
      'Valor saldo cuota': cuota.valorSaldoCuota,
      'Valor abono cuota': cuota.valorAbonoCuota,
      'Valor Cuota': cuota.valorCuota
      // Agregar más campos según sea necesario
    }));

    // Crear un libro de trabajo de Excel
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(datosParaExcel);

    // Agregar la hoja de cálculo al libro de trabajo
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Cuotas');

    // Crear un archivo blob y descargarlo
    XLSX.write(workbook, { bookType: 'xlsx', type: 'blob' }, (blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cuotas.xlsx';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }


}
