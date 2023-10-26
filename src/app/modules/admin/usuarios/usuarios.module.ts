import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsuariosRoutingModule } from './usuarios-routing.module';
import { FormUsuarioComponent } from './form-usuario/form-usuario.component';
import { GridUsuariosComponent } from './grid-usuarios/grid-usuarios.component';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatNativeDateModule, MatRippleModule } from '@angular/material/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSortModule } from '@angular/material/sort';
import { MatTabsModule } from '@angular/material/tabs';
import { SharedModule } from 'app/shared/shared.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { NgxMaskModule } from 'ngx-mask';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonToggleModule } from '@angular/material/button-toggle';


@NgModule({
  declarations: [
    FormUsuarioComponent,
    GridUsuariosComponent
  ],
  imports: [
    CommonModule,
    UsuariosRoutingModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    
    MatProgressBarModule,
    MatRippleModule,
    MatSidenavModule,
    MatSortModule,
    MatTableModule,
    
    SharedModule,
    MatFormFieldModule,   
    MatListModule,
    MatInputModule,
    MatSelectModule,    
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgxMaskModule,
    MatCardModule,
    MatButtonToggleModule,
    
    
  
    MatSidenavModule,
    MatSortModule,
    MatTableModule,
    MatTabsModule,
    MatMenuModule,
  
    

    MatFormFieldModule
  ]
})
export class UsuariosModule { }
