import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { response } from 'app/core/models/response.types';
import { StepCreacionService } from 'app/core/services/step-creacion.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'form-terminar',
  templateUrl: './form-terminar.component.html',
  styleUrls: ['./form-terminar.component.scss']
})
export class FormTerminarComponent implements OnInit {

  constructor(
    private _stepCreacionService: StepCreacionService,
    private _router: Router,

  ) { }

  ngOnInit(): void {
  }

  terminar(){
    let numeroSolicitud =Number(localStorage.getItem("numeroSolicitud"));
    this._stepCreacionService.terminarFormulario(numeroSolicitud).subscribe((resp: response) => {
      if (resp) {
        Swal.fire({
          icon: 'success',
          title: 'Completado',
          html: '<p>Se guardo el formulario con éxito</p>',
        })
        setTimeout(() => {
          this._router.navigate(['/gestion-credito']);
        }, 1000);
      }
    })
  }
}
