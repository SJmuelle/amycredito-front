import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreacionCreditoComponent } from './creacion-credito.component';

const routes: Routes = [
  {
    path: '',
    component: CreacionCreditoComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CreacionCreditoRoutingModule { }
