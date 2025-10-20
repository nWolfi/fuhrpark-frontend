import { inject, Injectable } from '@angular/core';
import { ApiAdapter } from '../api.adapter';
import { CreateFinishLocationDto } from '../../../models/api/dtos/finish_location_dtos/create_finish_location.dto';
import { API_ROUTES } from '../../../constants/constants';
import { FinishLocation } from '../../../models/api/entities/finish_location.model';
import { HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { NotificationPopUpService } from './notificationPopuUpService';

@Injectable({ providedIn: 'root' })
export class FinishLocationService {
  private readonly apiAdapter = inject(ApiAdapter);
  private readonly notificationPopUpService = inject(NotificationPopUpService);

  createFinishLocation(
    createStartLocationDto: CreateFinishLocationDto
  ): Observable<FinishLocation | undefined> {
    if (
      createStartLocationDto.user_input ||
      (createStartLocationDto.country &&
        createStartLocationDto.city &&
        createStartLocationDto.postal_code &&
        createStartLocationDto.street)
    ) {
      return this.apiAdapter.post<FinishLocation>(
        API_ROUTES.FINISH_LOCATION,
        createStartLocationDto
      );
    } else {
      this.notificationPopUpService.show('Felder falsch!');
      return of(undefined);
    }
  }

  getFinishLocationById(finishLocationId: string) {
    return this.apiAdapter.get<FinishLocation>(
      `${API_ROUTES.FINISH_LOCATION}/${finishLocationId}`
    );
  }

  getFinishLocation(
    country: string,
    city: string,
    postal_code: string,
    street: string,
    street_number?: string
  ) {
    const paramsObj: any = { country, city, postal_code, street };
    if (street_number) paramsObj.street_number = street_number;

    const httpParams = new HttpParams({ fromObject: paramsObj });

    return this.apiAdapter.get<FinishLocation>(API_ROUTES.START_LOCATION, {
      params: httpParams,
    });
  }
}
