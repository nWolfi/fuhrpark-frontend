import { inject, Injectable } from '@angular/core';
import { ApiAdapter } from '../api.adapter';
import { VehicleCare } from '../../../models/api/entities/vehicle_care.model';
import { API_ROUTES } from '../../../constants/constants';
import { CreateVehicleCareDto } from '../../../models/api/dtos/vehicle_care_dtos/create_vehicle_care.dto';

@Injectable({ providedIn: 'root' })
export class VehicleCareService {
  private readonly apiAdapter = inject(ApiAdapter);

  creatVehicleCare(createVehicleCareDto: CreateVehicleCareDto) {
    return this.apiAdapter.post<VehicleCare>(
      API_ROUTES.VEHICLE_CARE,
      createVehicleCareDto
    );
  }

  getVehicleCareById(vehicleCareId: string) {
    return this.apiAdapter.get<VehicleCare>(
      `${API_ROUTES.VEHICLE_CARE}/${vehicleCareId}`
    );
  }
}
