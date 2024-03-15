import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDrawer } from '@angular/material/sidenav';
import { FuseMediaWatcherService } from '@fuse/services/media-watcher';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-contabilidad',
  templateUrl: './contabilidad.component.html',
  styleUrls: ['./contabilidad.component.scss']
})
export class ContabilidadComponent implements OnInit, OnDestroy
{
    @ViewChild('drawer') drawer: MatDrawer;
    drawerMode: 'over' | 'side' = 'side';
    drawerOpened: boolean = true;
    panels: any[] = [];
    selectedPanel: string = 'cuentas';
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    /**
     * Constructor
     */
    constructor(
        private _changeDetectorRef: ChangeDetectorRef,
        private _fuseMediaWatcherService: FuseMediaWatcherService
    )
    {
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void
    {
        // Setup available panels
        this.panels = [
            {
                id         : 'cuentas',
                icon       : 'heroicons_outline:adjustments',
                title      : 'Cuentas',
                description: 'Configuración de las cuentas'
            },
            {
                id         : 'movimientos1',
                icon       : 'heroicons_outline:calculator',
                title      : 'Causación prestamo (dispercion capital)',
                description: 'Movimientos de Causación prestamo (dispercion capital)'
            },
            {
                id         : 'movimientos2',
                icon       : 'heroicons_outline:calculator',
                title      : 'Causacion intereses',
                description: 'Movimientos de Causacion intereses'
            },
            {
                id         : 'movimientos3',
                icon       : 'heroicons_outline:calculator',
                title      : 'Causacion prestamo (abono capital)',
                description: 'Movimientos de Causacion prestamo (abono capital)'
            },
            {
                id         : 'movimientos4',
                icon       : 'heroicons_outline:calculator',
                title      : 'Causacion abono intereses',
                description: 'Movimientos de Causacion abono intereses'
            },
            // {
            //     id         : 'security',
            //     icon       : 'heroicons_outline:lock-closed',
            //     title      : 'Security',
            //     description: 'Manage your password and 2-step verification preferences'
            // },
            // {
            //     id         : 'plan-billing',
            //     icon       : 'heroicons_outline:credit-card',
            //     title      : 'Plan & Billing',
            //     description: 'Manage your subscription plan, payment method and billing information'
            // },
            // {
            //     id         : 'notifications',
            //     icon       : 'heroicons_outline:bell',
            //     title      : 'Notifications',
            //     description: 'Manage when you\'ll be notified on which channels'
            // },
            // {
            //     id         : 'team',
            //     icon       : 'heroicons_outline:user-group',
            //     title      : 'Team',
            //     description: 'Manage your existing team and change roles/permissions'
            // }
        ];

        // Subscribe to media changes
        this._fuseMediaWatcherService.onMediaChange$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(({matchingAliases}) => {

                // Set the drawerMode and drawerOpened
                if ( matchingAliases.includes('lg') )
                {
                    this.drawerMode = 'side';
                    this.drawerOpened = true;
                }
                else
                {
                    this.drawerMode = 'over';
                    this.drawerOpened = false;
                }

                // Mark for check
                this._changeDetectorRef.markForCheck();
            });
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void
    {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Navigate to the panel
     *
     * @param panel
     */
    goToPanel(panel: string): void
    {
        this.selectedPanel = panel;

        // Close the drawer on 'over' mode
        if ( this.drawerMode === 'over' )
        {
            this.drawer.close();
        }
    }

    /**
     * Get the details of the panel
     *
     * @param id
     */
    getPanelInfo(id: string): any
    {
        return this.panels.find(panel => panel.id === id);
    }

    /**
     * Track by function for ngFor loops
     *
     * @param index
     * @param item
     */
    trackByFn(index: number, item: any): any
    {
        return item.id || index;
    }
}
