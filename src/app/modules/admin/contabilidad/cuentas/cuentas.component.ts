import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { response } from 'app/core/models/response.types';
import { ContabilidadService } from 'app/core/services/contabilidad.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'cuentas',
  templateUrl: './cuentas.component.html',
  styleUrls: ['./cuentas.component.scss']
})
export class CuentasComponent implements OnInit {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private _serviceContabilidad: ContabilidadService,

  ) {
    this.form = this.fb.group({
      prestamoCuentaDebito: ['', [Validators.required]],
      prestamoCuentaCredito: ['', [Validators.required]],
      interesCuentaDebito: ['', [Validators.required]],
      interesCuentaCredito: ['', [Validators.required]],
      abonoCapitalDebito: ['', [Validators.required]],
      abonoCapitalCredito: ['', [Validators.required]],
      abonoInteresDebito: ['', [Validators.required]],
      abonoInteresCredito: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this._serviceContabilidad.getCuentasSiigo().subscribe((resp: response) => {
      if (resp) {
        this.form.patchValue(resp.data[0]);
      }
    })
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let data = this.form.value;
    this._serviceContabilidad.saveCuentasSiigo(data).subscribe((resp: Response) => {
      if (resp) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se guardo con exito</strong></p>',
        })

      }
    })
  }


}
