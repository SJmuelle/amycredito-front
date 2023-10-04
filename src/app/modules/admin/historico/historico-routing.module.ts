import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GridHistoricoComponent } from './grid-historico/grid-historico.component';

const routes: Routes = [
   {
    path:"",
    component: GridHistoricoComponent
   }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistoricoRoutingModule { }
