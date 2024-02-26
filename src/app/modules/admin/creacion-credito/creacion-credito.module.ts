import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CreacionCreditoRoutingModule } from './creacion-credito-routing.module';
import { CreacionCreditoComponent } from './creacion-credito.component';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FuseFindByKeyPipeModule } from '@fuse/pipes/find-by-key';
import { SharedModule } from 'app/shared/shared.module';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { FormBasicosComponent } from './form/form-basicos/form-basicos.component';
import { FormCreacionCreditoComponent } from './form-creacion-credito/form-creacion-credito.component';
import { FormLaboralComponent } from './form/form-laboral/form-laboral.component';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { FormContactoComponent } from './form/form-contacto/form-contacto.component';
import { FormReferenciaComponent } from './form/form-referencia/form-referencia.component';
import { FormDetalleCreditoComponent } from './form/form-detalle-credito/form-detalle-credito.component';
import { FormDesembolsoComponent } from './form/form-desembolso/form-desembolso.component';
import { FormFormaPagoComponent } from './form/form-forma-pago/form-forma-pago.component';
import { FormCargueDocumentosComponent } from './form/form-cargue-documentos/form-cargue-documentos.component';
import { NgxMaskModule } from 'ngx-mask';
import { GridPlanPagoComponent } from './form/grid-plan-pago/grid-plan-pago.component';
import {MatTableModule} from '@angular/material/table';
import { FormCodeudorComponent } from './form/form-codeudor/form-codeudor.component';
import { FormTerminarComponent } from './form/form-terminar/form-terminar.component';
import { SimuladorComponent } from './simulador/simulador.component';
import { FormHistoricoComponent } from './form-historico/form-historico.component';
import { MatStepperModule } from '@angular/material/stepper';

@NgModule({
  declarations: [
    CreacionCreditoComponent,
    FormBasicosComponent,
    FormCreacionCreditoComponent,
    FormLaboralComponent,
    FormContactoComponent,
    FormReferenciaComponent,
    FormDetalleCreditoComponent,
    FormDesembolsoComponent,
    FormFormaPagoComponent,
    FormCargueDocumentosComponent,
    GridPlanPagoComponent,
    FormCodeudorComponent,
    FormTerminarComponent,
    SimuladorComponent,
    FormHistoricoComponent
  ],
  imports: [
    CommonModule,
    CreacionCreditoRoutingModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressBarModule,
    MatSelectModule,
    MatSidenavModule,
    MatSlideToggleModule,
    MatTooltipModule,
    FuseFindByKeyPipeModule,
    SharedModule,
    MatTabsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgxMaskModule,
    MatTableModule,
    MatStepperModule
  ]
})
export class CreacionCreditoModule { }
