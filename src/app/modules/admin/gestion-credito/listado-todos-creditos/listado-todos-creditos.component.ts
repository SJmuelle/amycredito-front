import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GestionCreditoService } from 'app/core/services/gestion-credito.service';
import { UserService } from 'app/core/user/user.service';
import { User } from 'app/core/user/user.types';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-listado-todos-creditos',
  templateUrl: './listado-todos-creditos.component.html',
  styleUrls: ['./listado-todos-creditos.component.scss']
})
export class ListadoTodosCreditosComponent implements OnInit {

  filtrer: any = { nombreCompleto: '' };
  data: any;
  private _unsubscribeAll: Subject<any> = new Subject<any>();
  user: User
  /**
   * Constructor
   */
  constructor(
      private _gestionCreditoService: GestionCreditoService,
      private _userService: UserService,
      private _router: Router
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
          .subscribe((data) => {
              debugger
              // Store the data
              this.data = data;
              console.log(data)
          });
      // Subscribe to the user service
      this._userService.user$
          .pipe((takeUntil(this._unsubscribeAll)))
          .subscribe((user: User) => {
              this.user = user;
              console.log(this.user)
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
      debugger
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


}
