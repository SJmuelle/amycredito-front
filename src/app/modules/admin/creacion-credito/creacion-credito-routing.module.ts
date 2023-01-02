import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreacionCreditoComponent } from './creacion-credito.component';
import { CargueResolver } from './creacion-credito.resolvers';

const routes: Routes = [
  {
    path: '',
    component: CreacionCreditoComponent,
    resolve: {
      CargueResolver
    },
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CreacionCreditoRoutingModule { }
