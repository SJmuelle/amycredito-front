import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionCreditoRoutingModule } from './gestion-credito-routing.module';
import { ListadoTodosCreditosComponent } from './listado-todos-creditos/listado-todos-creditos.component';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatRippleModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslocoModule } from '@ngneat/transloco';
import { SharedModule } from 'app/shared/shared.module';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FilterPipeModule } from 'ngx-filter-pipe';
import {MatStepperModule} from '@angular/material/stepper';


@NgModule({
  declarations: [
    ListadoTodosCreditosComponent
  ],
  imports: [
    CommonModule,
    GestionCreditoRoutingModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatDividerModule,
    MatIconModule,
    MatMenuModule,
    MatProgressBarModule,
    MatRippleModule,
    MatSidenavModule,
    MatSortModule,
    MatTableModule,
    MatTabsModule,
    NgApexchartsModule,
    TranslocoModule,
    SharedModule,
    FilterPipeModule,
    MatFormFieldModule,
    MatStepperModule
  ]
})
export class GestionCreditoModule { }
