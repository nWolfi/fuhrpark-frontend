import { inject, Injectable } from '@angular/core';
import { ApiAdapter } from '../api.adapter';
import { StartLocation } from '../../../models/api/entities/start_location.model';
import { API_ROUTES } from '../../../constants/constants';
import { CreateStartLocationDto } from '../../../models/api/dtos/start_location_dtos/create_start_location.dto';
import { NotificationPopUpService } from './notificationPopuUpService';
import { Observable, of } from 'rxjs';
import { HttpParams } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class StartLocationService {
  private readonly notificationPopUpService = inject(NotificationPopUpService);
  private readonly apiAdapter = inject(ApiAdapter);

  createStartLocation(
    createStartLocationDto: CreateStartLocationDto
  ): Observable<StartLocation | undefined> {
    if (
      createStartLocationDto.user_input ||
      (createStartLocationDto.country &&
        createStartLocationDto.city &&
        createStartLocationDto.postal_code &&
        createStartLocationDto.street)
    ) {
      return this.apiAdapter.post<StartLocation>(
        API_ROUTES.START_LOCATION,
        createStartLocationDto
      );
    } else {
      this.notificationPopUpService.show('Felder falsch!');
      return of(undefined);
    }
  }

  getStartLocationById(startLocationId: string) {
    return this.apiAdapter.get<StartLocation>(
      `${API_ROUTES.START_LOCATION}/${startLocationId}`
    );
  }

  getStartLocation(
    country: string,
    city: string,
    postal_code: string,
    street: string,
    street_number?: string
  ) {
    const paramsObj: any = { country, city, postal_code, street };
    if (street_number) paramsObj.street_number = street_number;

    const httpParams = new HttpParams({ fromObject: paramsObj });

    return this.apiAdapter.get<StartLocation>(API_ROUTES.START_LOCATION, {
      params: httpParams,
    });
  }
}
