import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { response } from 'app/core/models/response.types';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { PagosService } from 'app/core/services/pagos.service';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import { IoptionTable } from 'app/shared/table/table.component';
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
  listadoDocumentos: any;
  public encabezados: IoptionTable[] = [
    { name: "FechaPago", text: "Fecha pago", typeField: 'text' , pipeName: "date"},
    { name: "valorSaldoCuota", text: "Saldo cuota", typeField: 'text', pipeName: 'currency' },
    { name: "valorAbonoCuota", text: "Abono cuota", typeField: 'text', pipeName: 'currency' },
    { name: "valorCuota", text: "Cuota", typeField: 'text', pipeName: 'currency' },
  ]
  cuotasPagadas=[];
  constructor(
    private _GestionCreditoService: GestionCreditoService,
    private _stepCreacionService: StepCreacionService,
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
    this._stepCreacionService.getDocuments(this.numeroSolicitud, 1).subscribe((resp: response) => {
      if (resp) {
        this.listadoDocumentos = resp.data;
      }
    })
  }

  cuotaXpagar() {
    this._pagosService.cuotaXpagar("ns", this.numeroSolicitud).subscribe((resp: response) => {
      this.form.get('numeroSolicitud').setValue(resp.data[0].numeroSolicitud);
      this.form.get('numeroPlanPago').setValue(resp.data[0].planPagoId);

      this.cuotas = resp.data
    })
    this._pagosService.cuotaPagadas("ns", this.numeroSolicitud).subscribe((resp: response) => {
      this.cuotasPagadas = resp.data
    })
  }

  exportToExcel() {
    const worksheet: XLSX.WorkSheet = XLSX.utils.table_to_sheet(document.getElementById('cuotasTable'));
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, 'cuotas');
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: 'application/octet-stream' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(data);
    link.download = `${fileName}_export_${new Date().getTime()}.xlsx`;
    link.click();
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
          html: '<p>Se guardo el pago con exito</p>',
        })
        setTimeout(() => {
          this._router.navigate(['/pagos']);

        }, 1000);
      }
    })

  }




}
