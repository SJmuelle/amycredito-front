import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GridHistoricoComponent } from './grid-historico/grid-historico.component';
import { FormHistoricoComponent } from './form-historico/form-historico.component';

const routes: Routes = [
   {
    path:"",
    component: GridHistoricoComponent
   },
   {
    path:"formulario/:numeroSolicitud",
    component: FormHistoricoComponent
   }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistoricoRoutingModule { }
