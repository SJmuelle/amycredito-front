import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListadoTodosCreditosComponent } from './listado-todos-creditos/listado-todos-creditos.component';

const routes: Routes = [
  {
    path:"",
    component:ListadoTodosCreditosComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionCreditoRoutingModule { }
