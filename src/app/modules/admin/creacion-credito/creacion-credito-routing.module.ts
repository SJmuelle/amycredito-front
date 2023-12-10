import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreacionCreditoComponent } from './creacion-credito.component';
import { CargueResolver } from './creacion-credito.resolvers';
import { SimuladorComponent } from './simulador/simulador.component';

const routes: Routes = [
  {
    path: '',
    component: CreacionCreditoComponent,
    resolve: {
      CargueResolver
    },
  },
  {
    path: 'simulador',
    component: SimuladorComponent,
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
