import { ChangeDetectorRef, Component, OnInit, Inject, ViewChild } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { MatTabGroup } from '@angular/material/tabs';
import { StepCreacionService } from 'app/core/services/step-creacion.service';

type NewType = MatTabGroup;

@Component({
  selector: 'app-creacion-credito',
  templateUrl: './creacion-credito.component.html',
  styleUrls: ['./creacion-credito.component.scss']
})
export class CreacionCreditoComponent implements OnInit {
  // @ViewChild('courseSteps', { static: true }) courseSteps: MatTabGroup;
  currentStep: number = 0;
  drawerMode: 'over' | 'side' = 'side';
  drawerOpened: boolean = true;
  totalsteps = 11;
  steps: { order: number; title: string; subtitle: string; }[];


  constructor(
    @Inject(DOCUMENT) private _document: Document,
    private _changeDetectorRef: ChangeDetectorRef,
    private _stepCreacionService: StepCreacionService
  ) { }

  ngOnInit(): void {
    this._stepCreacionService.currentStep$.subscribe((currentStep) => {
      this.currentStep = currentStep;
      this.goToStep(this.currentStep);
    })
    this._stepCreacionService.formularioValido$.subscribe((estado) => {
      if (estado) {
        // Go to step
        this.goToStep(this.currentStep + 1);
        // Scroll the current step selector from sidenav into view
        this._scrollCurrentStepElementIntoView();
      }
    })

    this.steps = [
      {
        order: 0,
        title: 'Datos básicos',
        subtitle: '',
      },
      {
        order: 1,
        title: 'Datos de contacto',
        subtitle: '',
      },
      {
        order: 2,
        title: 'Información laboral',
        subtitle: '',
      },
      {
        order: 3,
        title: 'Información codeudor',
        subtitle: '',
      },
      {
        order: 4,
        title: 'Referencia',
        subtitle: '',
      },
      {
        order: 5,
        title: 'Detalles del credito',
        subtitle: '',
      },
      {
        order: 6,
        title: 'Desembolso',
        subtitle: '',
      },
      {
        order: 7,
        title: 'Plan de pago',
        subtitle: '',
      },
      {
        order: 8,
        title: 'Formas de pago',
        subtitle: '',
      },
      {
        order: 9,
        title: 'Cargue de documentos',
        subtitle: '',
      },
      {
        order: 10,
        title: 'Finalizar ',
        subtitle: '',
      }
    ]
  }


  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  /**
   * Go to given step
   *
   * @param step
   */
  goToStep(step: number): void {
    // Set the current step
    this.currentStep = step;

    // Go to the step
    // this.courseSteps.selectedIndex = this.currentStep;

    // Mark for check
    this._changeDetectorRef.markForCheck();
  }

  /**
 * Go to previous step
 */
  goToPreviousStep(): void {
    // Return if we already on the first step
    if (this.currentStep === 0) {
      return;
    }

    // Go to step
    this.goToStep(this.currentStep - 1);

    // Scroll the current step selector from sidenav into view
    this._scrollCurrentStepElementIntoView();
  }

  /**
   * Go to next step
   */
  goToNextStep(): void {
    // Return if we already on the last step
    if (this.currentStep === this.totalsteps) {
      return;
    }

    switch (this.currentStep) {
      case 0:
        this._stepCreacionService.saveDatosBasicos.next();
        break;
      case 1:
        this._stepCreacionService.saveDatosContacto.next();
        break;
      case 2:
        this._stepCreacionService.saveDatosLaboral.next();
        break;
      case 3:
        this._stepCreacionService.saveDatosCodeudor.next();
        break;
      case 4:
        this._stepCreacionService.saveDatosReferencia.next();
        break;
      case 5:
        this._stepCreacionService.saveDatosCredito.next();
        break;
      case 6:
        this._stepCreacionService.saveDatosDesembolso.next();
        break;
      case 7:
        this._stepCreacionService.saveDatosPago.next();
        break;
      case 8:
        // this._stepCreacionService.saveDatosCredito.next();
        break;
      default:
        break;
    }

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

  /**
   * Desplaza el elemento de paso actual desde
   * sidenav en la vista. Esto solo sucede cuando
   * botones anterior/siguiente presionados porque no queremos
   * para cambiar la posición de desplazamiento de la barra lateral
   * cuando el usuario hace clic en la barra lateral.
   *
   * @private
   */
  private _scrollCurrentStepElementIntoView(): void {

    // Envuelva todo en setTimeout para que podamos asegurarnos de que la clase 'paso actual' apunte al elemento correcto
    setTimeout(() => {

      // Get the current step element and scroll it into view
      const currentStepElement = this._document.getElementsByClassName('current-step')[0];
      if (currentStepElement) {
        currentStepElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }
}


