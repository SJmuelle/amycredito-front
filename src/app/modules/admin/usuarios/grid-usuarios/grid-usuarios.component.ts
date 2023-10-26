import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TableDataFilterService } from 'app/core/services/table-data-filter.service';
import { UsuariosService } from 'app/core/services/usuarios.service';
import { IoptionTable } from 'app/shared/table/table.component';

@Component({
  selector: 'app-grid-usuarios',
  templateUrl: './grid-usuarios.component.html',
  styleUrls: ['./grid-usuarios.component.scss']
})
export class GridUsuariosComponent implements OnInit {
 


  public data: any = [];
  public encabezados: IoptionTable[] = [
  
    { name: "identificacion", text: "Identificacion", typeField: 'text' },
    { name: "nombre", text: "Nombres", typeField: 'text',  },
    { name: "tipoUsuario", text: "Tipo Usuario", typeField: 'text', pipeName: "titleCase" },
    { name: "userName", text: "Usuario", typeField: 'text', },
    { name: "email", text: "Email", typeField: 'text', },
    { name: "celular", text: "Celular", typeField: 'text', }

   
  ]
 


  constructor(
  
    private _usuariosService:UsuariosService,
    private _router: Router,
    private _tableDataFilterService: TableDataFilterService,
  
    
    ) { 




  }


  public search(value): void {
    const filterValue = value.trim().toUpperCase();
    this._tableDataFilterService.sendFilterData(filterValue);
  }

  ngOnInit(): void {

    this._usuariosService.getUsuarios()
    .subscribe((data) => {
      this.data = data.data;
      console.log(data)
    });
  }


  onClickMenuItem(){
    this._router.navigate(['usuario/crear']);

  }

}
