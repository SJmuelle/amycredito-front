import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TableComponent } from './table/table.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { DataTablePipe } from './pipes/data-table.pipe';
import { SmPaginatorPipe } from './pipes/sm-paginator.pipe';
import { MatIconModule } from '@angular/material/icon';
import { InfoCreditoComponent } from './info-credito/info-credito.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        MatMenuModule,
        MatPaginatorModule,
        MatTableModule,
        MatIconModule,
        
    ],
    exports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        TableComponent,
        SmPaginatorPipe,
        DataTablePipe,
    ],
    declarations: [
      TableComponent,
      SmPaginatorPipe,
      DataTablePipe,
      InfoCreditoComponent,
      
    ]
})
export class SharedModule
{
}
