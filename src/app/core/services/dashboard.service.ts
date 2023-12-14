import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { AppSettingsService } from '../config/app-settings.service';
import { UtilityService } from './utility.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private _data: BehaviorSubject<any> = new BehaviorSubject(null);

  /**
   * Constructor
   */
  constructor(private _httpClient: HttpClient,
    private _appSettings: AppSettingsService,
    private _utilityService: UtilityService) {
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Accessors
  // -----------------------------------------------------------------------------------------------------

  /**
   * Getter for data
   */
  get data$(): Observable<any> {
    return this._data.asObservable();
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  /**
   * Get data
   */
  getData(): Observable<any> {
    return this._utilityService.getQuery(this._appSettings.getCredito.url.getAllCreditos)
      .pipe(
        tap((response: any) => {
          this._data.next(response.data);
        })
      );
  }

    /**
   * Get data
   */
    getClienteMora(): Observable<any> {
      return this._utilityService.getQuery(this._appSettings.pagos.url.clientesMora)
        .pipe(
          tap((response: any) => {
            this._data.next(response.data);
          })
        );
    }
}
