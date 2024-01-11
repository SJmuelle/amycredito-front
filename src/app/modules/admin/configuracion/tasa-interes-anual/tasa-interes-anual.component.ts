import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfiguracionService } from 'app/core/services/configuracion.service';
import { GenericService } from 'app/core/services/generic.service';
import { IoptionTable } from 'app/shared/table/table.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'tasa-interes-anual',
  templateUrl: './tasa-interes-anual.component.html',
  styleUrls: ['./tasa-interes-anual.component.scss']
})
export class TasaInteresAnualComponent implements OnInit {
  form: FormGroup;

  formulas = [];
  listado = [];
  public encabezados: IoptionTable[] = [
    {
      name: 'Option',
      text: '',
      typeField: 'function',
      callback: (data) => {

        this.gestion(data)
      },
      iconSGV: 'heroicons_outline:pencil',
    },
    { name: "id", text: "Id", typeField: 'text', pipeName: "number" },
    { name: "anno", text: "Año", typeField: 'text', pipeName: "number" },
    { name: "mes", text: "mes", typeField: 'text', pipeName: "number" },
    { name: "tasaEfectivaAnual", text: "Tasa efectiva anual", typeField: 'text', pipeName: "currency" },
    { name: "tasaPorcentaje", text: "Tasa porcentaje", typeField: 'text', pipeName: "currency" },
  ]
  seleccionado;
  constructor(
    private _genericService: GenericService,
    private _configuracionSErvice: ConfiguracionService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      periodo: ['', [Validators.required]],
      tasaEfectivaAnual: ['', [Validators.required]],
    });

  }

  ngOnInit(): void {
    this._genericService.getCargeInicial()
      .subscribe((res) => {
        this.formulas = res.data.tipoFormula;
        this.buscarTabla(this.formulas[0])
      });

  }

  buscarTabla(tipoFormula) {

    this._configuracionSErvice.getTipoFormula(tipoFormula.id)
      .subscribe((res) => {
        this.seleccionado = tipoFormula
        this.listado = res.data
      });
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let data = this.form.value;
    let periodo = data.periodo.split("-");
    data.anno = periodo[0];
    data.mes = periodo[1];
    data.periodo = periodo[0] + "" + periodo[1];
    data.tipoFormula = this.seleccionado.id
    this._configuracionSErvice.posSave(data).subscribe((resp: Response) => {
      if (resp) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se guardo el interes anual con exito</strong></p>',
        })
        setTimeout(() => {
          this.buscarTabla(this.seleccionado)

        }, 1000);
      }
    })
  }
  gestion(data) {
    Swal.fire({
      html: `¿Desea editar la tasa de interes anaul del periodo ${data.periodo}?`,
      input: "number",
      inputValue:data.tasaEfectivaAnual,
      inputAttributes: {
        min: "0",
      },
      showCancelButton: true,
      cancelButtonText: "Cancelar",
      confirmButtonText: "Cambiar",
      confirmButtonColor:"#053B50",
      showLoaderOnConfirm: true,
      preConfirm: async (tasa) => {
        try {
          this._configuracionSErvice.posUpdate(tasa,data.id).subscribe((resp: Response) => {
            return resp;
          });
          // const githubUrl = `
          //   https://api.github.com/users/${login}
          // `;
          // const response = await fetch(githubUrl);
          // if (!response.ok) {
          //   return Swal.showValidationMessage(`
          //     ${JSON.stringify(await response.json())}
          //   `);
          // }
          // return response.json();
        } catch (error) {
          Swal.showValidationMessage(`
            Request failed: ${error}
          `);
        }
      },
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se actualizo el interes anual con exito</strong></p>',
        })
        setTimeout(() => {
          this.buscarTabla(this.seleccionado)

        }, 1000);
      }
    });
  }
}


