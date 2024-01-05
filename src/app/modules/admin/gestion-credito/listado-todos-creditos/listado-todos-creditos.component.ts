import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { TableDataFilterService } from 'app/core/services/table-data-filter.service';
import { UserService } from 'app/core/user/user.service';
import { User } from 'app/core/user/user.types';
import { IoptionTable } from 'app/shared/table/table.component';
import { Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'app-listado-todos-creditos',
    templateUrl: './listado-todos-creditos.component.html',
    styleUrls: ['./listado-todos-creditos.component.scss']
})
export class ListadoTodosCreditosComponent implements OnInit {

    public data: any = [];
    public encabezados: IoptionTable[] = [
        {
            name: 'Option',
            text: '',
            typeField: 'function',
            callback: (data) => {
                const { numeroSolicitud } = data
                this.gestion(numeroSolicitud)
            },
            iconSGV: 'heroicons_outline:pencil',
        },
        { name: "numeroSolicitud", text: "Solicitud", typeField: 'text' },
        // { name: "lineaNegocio?.nombre", text: "Linea de negocio", typeField: 'json' },
        { name: "identificacion", text: "Identificación", typeField: 'text', pipeName: "document" },
        { name: "nombreCompleto", text: "Cliente", typeField: 'text', pipeName: "titleCase" },
        { name: "plazo", text: "Plazo", typeField: 'text', pipeName: "number" },
        { name: "valorCuota", text: "Valor cuota", typeField: 'text', pipeName: "number" },
        { name: "valorSolicitado", text: "Valor solicitado", typeField: 'text', pipeName: 'currency' },
        { name: "montoAprobado", text: "Monto aprobado", typeField: 'text', pipeName: 'currency' },
        { name: "nombreEstadoCredito", text: "Estado", typeField: 'text' }
    ]
    private _unsubscribeAll: Subject<any> = new Subject<any>();
    /**
     * Constructor
     */
    constructor(
        private _gestionCreditoService: GestionCreditoService,
        private _router: Router,
        private _tableDataFilterService: TableDataFilterService,
    ) {
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void {
        this._gestionCreditoService.getData()
            .subscribe((respuesta) => {
                // Store the data
                this.data = respuesta.data;
            });
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    ir(data) {

        localStorage.setItem("numeroSolicitud", data.numeroSolicitud);
    }

    /**
     * Track by function for ngFor loops
     *
     * @param index
     * @param item
     */
    trackByFn(index: number, item: any): any {
        return item.id || index;
    }

    public search(value): void {
        const filterValue = value.trim().toUpperCase();
        this._tableDataFilterService.sendFilterData(filterValue);
    }
    // -----------------------------------------------------------------------------------------------------
    // @ Private methods
    // -----------------------------------------------------------------------------------------------------

    private gestion(id) {
        const resultadosFiltrados = this.data.find(item => item.numeroSolicitud == id);
        console.log(resultadosFiltrados);
        switch (resultadosFiltrados.estadoCredito) {
            case 'EP':
                localStorage.setItem("numeroSolicitud", id);
                this._router.navigate(['/creacion-credito']);
                localStorage.setItem("lineaNegocio", resultadosFiltrados.lineaNegocio.id);

                break;
            case 'DE':
                localStorage.removeItem("numeroSolicitud");
                this._router.navigate(['/pagos/formulario/' + id]);
                break;
            case 'PD':
                this._router.navigate(['/desembolso/formDesembolso/' + id]);

                break

            default:
                break;
        }


    }
    go() {

        // localStorage.setItem("numeroSolicitud", null);


        localStorage.removeItem("numeroSolicitud");
        this._router.navigate(['/creacion-credito/simulador']);



    }
}
