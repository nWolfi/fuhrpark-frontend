import { inject, Injectable } from '@angular/core';
import { ApiAdapter } from '../api.adapter';
import { Driver } from '../../../models/api/entities/driver.model';
import { API_ROUTES } from '../../../constants/constants';
import { HttpParams } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DriverService {
  private readonly apiAdapter = inject(ApiAdapter);

  getDriverById(driverId: string) {
    return this.apiAdapter.get<Driver>(`${API_ROUTES.DRIVERS}/${driverId}`);
  }

  getDriverByAcronym(driverAcronym: string) {
    const httpParams = new HttpParams({
      fromObject: { acronym: driverAcronym },
    });
    return this.apiAdapter.get<Driver>(API_ROUTES.DRIVERS, {
      params: httpParams,
    });
  }
}
