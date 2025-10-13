import { Component, inject, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Vehicle } from '../../models/api/entities/vehicle.model';
import { NotificationPopUpService } from '../../core/api/services/notificationPopuUpService';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FuelDisplay } from '../fuel-display/fuel-display';

@Component({
  selector: 'app-vehicle-component',
  imports: [MatIconModule, CommonModule, FuelDisplay],
  templateUrl: './vehicle-component.html',
  styleUrl: './vehicle-component.scss',
})
export class VehicleComponent {
  private readonly notificationPopUpService = inject(NotificationPopUpService);
  private readonly router = inject(Router);

  @Input() vehicle: Vehicle = {
    vehicle_id: '',
    license_plate: '',
    fuel_level: 0,
    fuel_capacity: 0,
    odometer: 0,
    is_in_usage: false,
    fuel_type: '',
    cleaned: false,
  };

  vehicleClicked(vehicle: Vehicle) {
    if (!vehicle.is_in_usage) {
      this.router.navigate(['start-trip', vehicle.vehicle_id]);
    } else {
      this.notificationPopUpService.show(
        `${vehicle.license_plate} is already in usage!`
      );
    }
  }
}
