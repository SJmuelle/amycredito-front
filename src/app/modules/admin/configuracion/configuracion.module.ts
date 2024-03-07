import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ConfiguracionRoutingModule } from './configuracion-routing.module';
import { TasaInteresAnualComponent } from './tasa-interes-anual/tasa-interes-anual.component';
import { ConfiguracionComponent } from './configuracion.component';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FuseAlertModule } from '@fuse/components/alert';
import { SharedModule } from 'app/shared/shared.module';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTabsModule } from '@angular/material/tabs';
import { MatMenuModule } from '@angular/material/menu';
import { AdjuntoCreditoComponent } from './adjunto-credito/adjunto-credito.component';


@NgModule({
  declarations: [
    TasaInteresAnualComponent,
    ConfiguracionComponent,
    AdjuntoCreditoComponent
  ],
  imports: [
    CommonModule,
    ConfiguracionRoutingModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatSidenavModule,
    MatSlideToggleModule,
    FuseAlertModule,
    SharedModule,
    MatTabsModule,
    MatMenuModule,
  ]
})
export class ConfiguracionModule { }
