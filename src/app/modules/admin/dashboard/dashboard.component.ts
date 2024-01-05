import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardService } from 'app/core/services/dashboard.service';
import { UserService } from 'app/core/user/user.service';
import { User } from 'app/core/user/user.types';
import { IoptionTable } from 'app/shared/table/table.component';
import { ApexOptions } from 'ng-apexcharts';
import { Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

    private scrollSpeed: number = 280;
    private scrollGap: number = 50;
    mostrarTotales: boolean = true;
    blockNext: boolean = false;
    blockPrevios: boolean = true;

    totales: any[]

    public currentTotalMobil: any;



    filtrer: any = { nombreCompleto: '' };
    data: any;
    dataMora: any=[];
    private _unsubscribeAll: Subject<any> = new Subject<any>();
    user: User
    agrupado: any[];

    public encabezados: IoptionTable[] = [
        // {
        //     name: 'Option',
        //     text: '',
        //     typeField: 'function',
        //     callback: (data) => {
        //         const { numeroSolicitud } = data
        //         this.gestion(numeroSolicitud)
        //     },
        //     iconSGV: 'heroicons_outline:pencil',
        // },
        { name: "numeroSolicitud", text: "Solicitud", typeField: 'text' },
        { name: "FechaPago", text: "Fecha", typeField: 'text', pipeName:"date" },
        { name: "infoCliente.identificacionTitular", text: "Identificación", typeField: 'text', pipeName: "document" },
        { name: "infoCliente.nombreTitular", text: "Cliente", typeField: 'text', pipeName: "titleCase" },
        { name: "infoCliente.celularTitular", text: "Celular", typeField: 'text', pipeName: "titleCase" },
        { name: "valorSaldoCuota", text: "Saldo cuota", typeField: 'text', pipeName: "number" },
        { name: "valorAbonoCuota", text: "Abono cuota", typeField: 'text', pipeName: "number" },
        { name: "valorCuota", text: "Cuota", typeField: 'text', pipeName: 'currency' },
    ]
    /**
     * Constructor
     */
    constructor(
        private _dashboardService: DashboardService,
        private _userService: UserService,
        private _router: Router,
        private cd: ChangeDetectorRef
    ) {
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void {
        this._dashboardService.data$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe((data) => {
                // Store the data
                this.data = data;
                console.log(data)

                const solicitudesCredito = data;


                // Objeto para agrupar las solicitudes por estadoCredito y calcular el total de cantidades y valorSolicitado
                const gruposPorEstado = {};

                // Variable para calcular el total de valorSolicitado de todos los grupos
                let totalGeneralValorSolicitado = 0;

                for (const solicitud of solicitudesCredito) {
                    const estadoCredito = solicitud.estadoCredito;
                    const valorSolicitado = solicitud.valorSolicitado;

                    if (!gruposPorEstado[estadoCredito]) {
                        gruposPorEstado[estadoCredito] = {
                            solicitudes: [],
                            totalCantidad: 0,
                            totalValorSolicitado: 0
                        };
                    }

                    gruposPorEstado[estadoCredito].solicitudes.push(solicitud);
                    gruposPorEstado[estadoCredito].totalCantidad += 1; // Contamos las solicitudes
                    gruposPorEstado[estadoCredito].totalValorSolicitado += valorSolicitado;

                    totalGeneralValorSolicitado += valorSolicitado;
                }

                // Crear un nuevo array con índices numéricos a partir del objeto de grupos
                this.agrupado = Object.values(gruposPorEstado);

                console.log(this.agrupado);
                console.log("Total de valorSolicitado de todos los grupos:", totalGeneralValorSolicitado);

                this.totales = [
                    {
                        "nombre_unidad_negocio": "Totales",
                        "color": "#919AA1",
                        "color_2": "#879095",
                        "cantidad_solicitud": this.data.length,
                        "cantidad_devolucion": 13,
                        "total_solicitud": totalGeneralValorSolicitado,
                        "total_devolucion": 86362819,
                        "orden": 1,
                        "unidad": "{32,22,30,1}",
                        "seleccionado": true,
                        "inicial_unidad_negocio": "T"
                    },
                    {
                        "nombre_unidad_negocio": "En Proceso",
                        "color": "#4B9994",
                        "color_2": "#64CCC5",
                        "cantidad_solicitud": this.agrupado[0].totalCantidad,
                        "cantidad_devolucion": 2,
                        "total_solicitud": this.agrupado[0].totalValorSolicitado,
                        "total_devolucion": 25000000,
                        "orden": 2,
                        "unidad": "{32}",
                        "seleccionado": false,
                        "inicial_unidad_negocio": "EP"
                    },
                    {
                        "nombre_unidad_negocio": "Desembolso",
                        "color": "#0E4354",
                        "color_2": "#176B87",
                        "cantidad_solicitud": this.agrupado[1].totalCantidad,
                        "cantidad_devolucion": 2,
                        "total_solicitud": this.agrupado[1].totalValorSolicitado,
                        "total_devolucion": 40564819,
                        "orden": 3,
                        "unidad": "{22}",
                        "seleccionado": false,
                        "inicial_unidad_negocio": "D"
                    },
                    {
                        "nombre_unidad_negocio": "Pagos",
                        "icono": "assets/icons/agendas/microCredito.svg",
                        "color": "#265669",
                        "color_2": "#053B50",
                        "cantidad_solicitud": this.agrupado[2].totalCantidad,
                        "cantidad_devolucion": 2,
                        "total_solicitud": this.agrupado[2].totalValorSolicitado,
                        "total_devolucion": 20000000,
                        "orden": 4,
                        "unidad": "{1}",
                        "seleccionado": false,
                        "inicial_unidad_negocio": "P"
                    },

                ];




            });

        //     this._dashboardService.getClienteMora()
        //     .subscribe((respuesta) => {
        //         // Store the data
        //         this.dataMora = respuesta.data;
        //     });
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

    // -----------------------------------------------------------------------------------------------------
    // @ Private methods
    // -----------------------------------------------------------------------------------------------------

    ngAfterViewInit(): void {
        //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
        //Add 'implements AfterViewInit' to the class.
        setTimeout(() => {
            this.checkScrollWidth()
        }, 1000);


    }


    nextTotalesSlider() {
        var slider: HTMLElement = document.getElementById("totalesScroll");
        const currentScroll = slider.scrollLeft

        const width = slider.offsetWidth
        const widthContainer = slider.scrollWidth
        const nextEventClose = widthContainer <= (currentScroll + width + (this.scrollSpeed * 2) + this.scrollGap)

        const move = nextEventClose ? widthContainer : currentScroll + this.scrollSpeed

        slider.scroll({
            left: move,
            behavior: 'smooth'
        })

        if (this.blockPrevios) this.blockPrevios = false;
        this.limitNext(move)
    }

    previousTotalesSlider() {
        var slider: HTMLElement = document.getElementById("totalesScroll");
        const currentScroll = slider.scrollLeft

        const width = slider.offsetWidth
        const nextEventClose = (currentScroll - (this.scrollSpeed * 2) - this.scrollGap) <= 0

        const move = nextEventClose ? 0 : currentScroll - this.scrollSpeed


        slider.scroll({
            left: move,
            behavior: 'smooth'
        })

        this.blockPrevios = move <= 0
        if (this.blockNext) this.blockNext = false;
    }

    /**
   *
   * @param estado
   */
    public cambiarEstado(estado) {
        this.mostrarTotales = estado;
    }

    /**
  *
  * retornar si ya se ha llegado al limite del next
  */

    limitNext(currentScroll: number) {
        var slider: HTMLElement = document.getElementById("totalesScroll");

        const width = slider.offsetWidth
        const widthContainer = slider.scrollWidth

        this.blockNext = widthContainer <= (currentScroll + width)
    }

    filter(unidad) {
        this.quitarHovers();

        //     const arrayUnidades = this.convertirCadenaAArray(unidad) // {}

        //    const datosFiltrados = this.dataTable.filter(item => {
        //     let guardar: boolean = false

        //     arrayUnidades.forEach(unidadNegocio => {
        //         if(unidadNegocio === item.unidadNegocioFabrica){
        //             guardar = true
        //             return
        //         }
        //     });
        //     return guardar
        //    })

        //    this.dataFilter.emit(datosFiltrados)
    }

    quitarHovers() {
        this.totales.forEach(total => {
            total.seleccionado = false;
        })
    }





    /**
    *
    * Verifica si la la pantalla puede cargar todo el contenedor y deshabilita los botónes next y previous
    */

    checkScrollWidth() {
        var slider: HTMLElement = document.getElementById("totalesScroll");

        const width = slider.offsetWidth
        const widthContainer = slider.scrollWidth

        if (width >= widthContainer) {
            this.blockNext = true;
            this.blockPrevios = true;

            this.cd.detectChanges();
        }

    }

    changeCurrentTotalMovil(total) {
        this.filter(total.unidad);
        total.seleccionado = true;
        this.currentTotalMobil = total;
    }

    public isMobil() {
        return window.innerWidth < 600;
    }

    estoySelecionado(total) {
        return total.nombre_unidad_negocio = this.currentTotalMobil.nombre_unidad_negocio
    }

}
