import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuariosModule } from './usuarios.module';
import { GridUsuariosComponent } from './grid-usuarios/grid-usuarios.component';
import { FormUsuarioComponent } from './form-usuario/form-usuario.component';


const routes: Routes = [
  {
    path:"",
    component:GridUsuariosComponent
  },
  {
    path:"usuario",
    component:FormUsuarioComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsuariosRoutingModule { }
