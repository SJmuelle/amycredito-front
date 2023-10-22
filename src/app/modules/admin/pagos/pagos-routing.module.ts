import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GridPagosComponent } from './grid-pagos/grid-pagos.component';
import { FormPagosComponent } from './form-pagos/form-pagos.component';
import { DesembolsoComponent } from '../desembolso/desembolso.component';

const routes: Routes = [
  {
    path:"",
    component:GridPagosComponent
  },
  {
    path:"formulario/:numeroSolicitud",
    component:FormPagosComponent
  }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagosRoutingModule { }
