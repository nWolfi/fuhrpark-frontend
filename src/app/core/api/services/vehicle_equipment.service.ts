import { inject, Injectable } from '@angular/core';
import { ApiAdapter } from '../api.adapter';
import { CreateVehicleEquipmentDto } from '../../../models/api/dtos/vehicle_equipment_dtos/create_vehicle_equipment.dto';
import { VehicleEquipment } from '../../../models/api/entities/vehicle_equipment.model';
import { API_ROUTES } from '../../../constants/constants';

@Injectable({ providedIn: 'root' })
export class VehicleEquipmentService {
  private readonly apiAdapter = inject(ApiAdapter);

  createVehicleEquipment(createVehicleEquipmentDto: CreateVehicleEquipmentDto) {
    return this.apiAdapter.post<VehicleEquipment>(
      API_ROUTES.VEHICLE_EQUIPMENT,
      createVehicleEquipmentDto
    );
  }

  getVehicleEquipmentById(vehicleEquipmentId: string) {
    return this.apiAdapter.get<VehicleEquipment>(
      `${API_ROUTES.VEHICLE_EQUIPMENT}/${vehicleEquipmentId}`
    );
  }
}
