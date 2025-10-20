import { inject, Injectable } from '@angular/core';
import { ApiAdapter } from '../api.adapter';
import { Vehicle } from '../../../models/api/entities/vehicle.model';
import { API_ROUTES } from '../../../constants/constants';
import { CreateVehicleDto } from '../../../models/api/dtos/vehicle_dtos/create_vehicle.dto';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly apiAdapter = inject(ApiAdapter);

  createVehicle(
    odometer: number,
    fuel_level: number,
    license_plate: string,
    fuel_type?: string,
    is_in_usage?: boolean,
    cleaned?: boolean
  ): Observable<Vehicle> {
    const vehicle: CreateVehicleDto = {
      odometer: odometer,
      fuel_level: fuel_level,
      license_plate: license_plate,
      fuel_type: fuel_type ? fuel_type : undefined,
      is_in_usage: is_in_usage ? is_in_usage : false,
      cleaned: cleaned ? cleaned : false,
    };
    return this.apiAdapter.post<Vehicle>(API_ROUTES.VEHICLES, vehicle);
  }

  updateVehicle() {}

  getAllVehicles(): Observable<Vehicle[]> {
    return this.apiAdapter.get<Vehicle[]>(API_ROUTES.VEHICLES);
  }

  getVehicleById(vehicleId: string) {
    return this.apiAdapter.get<Vehicle>(`${API_ROUTES.VEHICLES}/${vehicleId}`);
  }

  deleteVehicle() {}
}
