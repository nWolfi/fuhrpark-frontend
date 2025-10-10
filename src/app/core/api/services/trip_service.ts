import { inject, Injectable } from '@angular/core';
import { ApiAdapter } from '../api.adapter';
import { Trip } from '../../../models/api/entities/trip.model';
import { CreateTripDto } from '../../../models/api/dtos/trip_dtos/create_trip.dto';
import { API_ROUTES } from '../../../constants/constants';

@Injectable({ providedIn: 'root' })
export class TripService {
  private readonly apiAdapter = inject(ApiAdapter);

  createTrip(createTripDto: CreateTripDto) {
    return this.apiAdapter.post<Trip>(API_ROUTES.TRIP, createTripDto);
  }

  getTripbyId(tripId: string) {
    return this.apiAdapter.get<Trip>(`${API_ROUTES.TRIP}/${tripId}`);
  }
}
