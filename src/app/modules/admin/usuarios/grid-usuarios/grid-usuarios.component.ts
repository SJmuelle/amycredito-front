import { Component, OnInit } from '@angular/core';
import { UsuariosService } from 'app/core/services/usuarios.service';

@Component({
  selector: 'app-grid-usuarios',
  templateUrl: './grid-usuarios.component.html',
  styleUrls: ['./grid-usuarios.component.scss']
})
export class GridUsuariosComponent implements OnInit {
  data: any;


  constructor(
  
    private _usuariosService:UsuariosService,
  ) { }

  ngOnInit(): void {

    this._usuariosService.getUsuarios()
    .subscribe((data) => {
      this.data = data.data;
      console.log(data)
    });
  }

}
