import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsuariosRoutingModule } from './usuarios-routing.module';
import { FormUsuarioComponent } from './form-usuario/form-usuario.component';
import { GridUsuariosComponent } from './grid-usuarios/grid-usuarios.component';


@NgModule({
  declarations: [
    FormUsuarioComponent,
    GridUsuariosComponent
  ],
  imports: [
    CommonModule,
    UsuariosRoutingModule
  ]
})
export class UsuariosModule { }
