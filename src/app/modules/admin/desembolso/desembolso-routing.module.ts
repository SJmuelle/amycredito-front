import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DesembolsoComponent } from './desembolso.component';
import { GridDesembolsoComponent } from './grid-desembolso/grid-desembolso.component';
import { FormDesembolsoComponent } from './form-desembolso/form-desembolso.component';

const routes: Routes = [
  {
    path: '',
    component:DesembolsoComponent,
    children: [
      { path: '', component: GridDesembolsoComponent },
      { path: 'formDesembolso/:numeroSolitcitud', component: FormDesembolsoComponent }
    ]


  }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DesembolsoRoutingModule { }
